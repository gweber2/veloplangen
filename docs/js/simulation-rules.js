// Browser-side interpretation of the published fact sheets. The legacy PHP
// decision table was not included in the public frontend.
const factSheets = {
  mixed: ["I-01", "Radfahren im Mischverkehr", "Circulation en trafic mixte"],
  advisory: ["I-02", "Angebotsstreifen", "Voie cyclable suggestive"],
  narrowed: ["I-03", "Angebotsstreifen mit verengter Kernfahrbahn", "Voie cyclable suggestive sur chaussée rétrecie"],
  lane: ["I-04", "Radfahrstreifen", "Voie cyclable"],
  track: ["I-05", "Einrichtungsverkehr", "Piste cyclable unidirectionelle"],
  trackOneSide: ["I-06", "Radweg ‐ Zweirichtungsverkehr, einseitig", "Piste cyclable bidirectionelle (un côté)"],
  trackBothSides: ["I-06", "Radweg ‐ Zweirichtungsverkehr, beidseitig", "Piste cyclable bidirectionelle (deux côtés)"],
  separatedPathOneSide: ["I-07", "Getrennter Geh‐ und Radweg, einseitig", "Chemin pour piétons et cyclistes séparé (un côté)"],
  separatedPathBothSides: ["I-07", "Getrennter Geh‐ und Radweg, beidseitig", "Chemin pour piétons et cyclistes séparé (deux côtés)"],
  mixedPathOneSide: ["I-08", "Gemeinsamer Geh‐ und Radweg, einseitig", "Chemin pour piétons et cyclistes mixte (un côté)"],
  mixedPathBothSides: ["I-08", "Gemeinsamer Geh‐ und Radweg, beidseitig", "Chemin pour piétons et cyclistes mixte (deux côtés)"],
  contraflow: ["I-09", "Öffnen der Einbahnstraßen für Radfahrer in Gegenrichtung", "Circulation cycliste à contre sens dans les sens uniques"],
  pedestrian: ["I-10", "Radfahren in autofreien Zonen", "Le vélo dans les zones piétonnes"],
  bicycleStreet: ["I-11", "Fahrradstraße", "Rue cyclable"],
  parking: ["S-01", "Radfahren entlang von Parkstreifen", "Circulation cycliste le long du stationnement"],
};

function recommendFactSheets(input) {
  if (input.direction === "pedestrian") return [factSheets.pedestrian];
  const speed = Number(input.speed);
  const traffic = Number(input.traffic);
  const road = Number(input.roadwidth);
  const heavy = Number(input.heavypercent) >= 5;
  if (!Number.isFinite(traffic) || traffic < 0 || !Number.isFinite(road)) return [];

  const parkingWidth = Number(input.leftmagicside || 0) + Number(input.rightmagicside || 0);
  const leftPavement = Number(input.leftsidepedestrianschosen || 0);
  const rightPavement = Number(input.rightsidepedestrianschosen || 0);
  const availableSide = (side, pavement) => (input.roadchosen
    ? input[side + "sideadjacenttoroad"]
    : input[side + "marginneeded"])
    ? Math.max(0, Number(input[side + "side"] || 0) - 1.5 * pavement)
    : 0;
  const left = availableSide("left", leftPavement);
  const right = availableSide("right", rightPavement);
  const width = road + left + right;
  const roadsideWidth = left + right;
  const recommendations = [];

  if (input.direction === "single") {
    const minimumWidth = speed === 50 ? 5 : traffic < 300 ? (heavy ? 3.5 : 3) : (heavy ? 4.75 : 3.75);
    if (input.roadchosen && width >= minimumWidth) recommendations.push(factSheets.contraflow);
  }

  if (input.direction === "double") {
    // I-01 through I-04 describe carriageway designs. The 30 km/h
    // overlaps for I-02 and I-03 are also observed in the live simulator.
    const mixedLimit = {
      30: road < 6 ? 500 : road < 7 ? 400 : 600,
      50: road < 6 ? 300 : road < 7 ? 200 : 400,
      70: 100,
    }[speed];
    if (input.roadchosen && road > parkingWidth && !heavy && traffic <= mixedLimit) {
      recommendations.push(factSheets.mixed);
    }

    const advisoryWidth = speed === 70 || heavy ? 7.5 : 7;
    const advisoryLimit = speed === 70 ? 200 : 800;
    const advisoryMaxWidth = speed === 70 ? 9.5 : 8.5;
    if (input.roadchosen && width >= advisoryWidth && width < advisoryMaxWidth
        && traffic <= advisoryLimit && !(speed === 70 && heavy)) {
      recommendations.push(factSheets.advisory);
    }

    const narrowedLimit = { 30: 600, 50: 300, 70: 100 }[speed];
    if (input.roadchosen && !heavy && width >= 4.8 && width < 7 && traffic <= narrowedLimit) {
      recommendations.push(factSheets.narrowed);
    }

    const lanePossible = (speed === 50 && width >= 8.5 && traffic >= 300 && traffic <= 1000
      && (road >= 8.5 || roadsideWidth >= 2))
      || (speed === 70 && width >= 9.5 && traffic <= 300);
    if (input.roadchosen && lanePossible) recommendations.push(factSheets.lane);

    // I-05 through I-08 require a separated facility and room for
    // the motor traffic, separation and any existing pedestrian space.
    const separationNeeded = (speed === 50 && traffic > 700) || (speed === 70 && traffic > 300);
    if (separationNeeded) {
      const outsideTown = speed === 70;
      const trackWidth = outsideTown ? 11 : 9;
      const twoWayTrackWidth = outsideTown ? 9.75 : 8.5;
      const minimumSideWidth = outsideTown ? 3.25 : 2.5;
      if (input.roadchosen) {
        if (width >= trackWidth && (heavy || roadsideWidth >= minimumSideWidth)) {
          recommendations.push(factSheets.track);
        }
        const minimumCarriageway = outsideTown ? 6.5 : 6;
        if (width >= twoWayTrackWidth && (road >= twoWayTrackWidth || roadsideWidth >= 2)) {
          recommendations.push(factSheets.trackOneSide);
        }
        if (road >= 2 * twoWayTrackWidth - minimumCarriageway
          || (left >= minimumSideWidth && right >= minimumSideWidth)) {
          recommendations.push(factSheets.trackBothSides);
        }

        const hasLeftPavement = leftPavement && input.leftsideadjacenttoroad;
        const hasRightPavement = rightPavement && input.rightsideadjacenttoroad;
        const pavementSpace = width + 1.5 * (
          (hasLeftPavement ? leftPavement : 0) + (hasRightPavement ? rightPavement : 0)
        );
        if ((hasLeftPavement || hasRightPavement) && pavementSpace >= (outsideTown ? 11.25 : 10)) {
          recommendations.push(factSheets.separatedPathOneSide);
        }
        if (hasLeftPavement && hasRightPavement && pavementSpace >= (outsideTown ? 14 : 12)) {
          recommendations.push(factSheets.separatedPathBothSides);
        }
        if ((hasLeftPavement || hasRightPavement) && pavementSpace >= twoWayTrackWidth) {
          recommendations.push(factSheets.mixedPathOneSide);
        }
        if (hasLeftPavement && hasRightPavement && pavementSpace >= (outsideTown ? 13 : 11)) {
          recommendations.push(factSheets.mixedPathBothSides);
        }
      } else {
        if (Math.max(left, right) >= minimumSideWidth) recommendations.push(factSheets.trackOneSide);
        if (Math.min(left, right) >= minimumSideWidth) recommendations.push(factSheets.trackBothSides);
      }
    }

    if (input.roadchosen && road >= 4 && speed === 30 && traffic < 300) {
      recommendations.push(factSheets.bicycleStreet);
    }
  }

  if (recommendations.length && input.parkingsolutions) recommendations.push(factSheets.parking);
  return recommendations;
}

function calculateSimulation({ inputs, render }) {
  const solutions = recommendFactSheets(inputs);
  render({ success: Number(solutions.length > 0), solutions });
}

function renderBrochures(solutions) {
  const list = document.querySelector(".brochureslist");
  const links = solutions.map(([id, german, french]) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "../brochures/" + id + ".pdf";
    link.target = "_blank";
    link.rel = "noopener";
    link.title = french;
    for (const [className, label] of [["blfs", id], ["bldd", german], ["bldf", french]]) {
      const span = document.createElement("span");
      span.className = className;
      span.textContent = label;
      link.append(span);
    }
    item.append(link);
    return item;
  });
  list.replaceChildren(...links);
}
