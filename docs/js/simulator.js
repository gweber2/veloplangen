gsap.registerPlugin(CustomEase, CustomWiggle);
const validationWiggle = CustomWiggle.create("validationWiggle", { wiggles: 5, type: "easeOut" });
const siteurl = new URL("../", document.currentScript.src).href.replace(/\/$/, "");
$(window).on("resize", () => checkStepHeight(0));

function checkStepHeight(e) {
  ($("#mainContainer.platform").removeClass("toosmall"),
    (calcContentHeight = 180),
    $("#streetType").hasClass("active")
      ? $("#streetType .question.active, #simContainer.active").each(
          function () {
            calcContentHeight += $(this).outerHeight();
          },
        )
      : $("#intro").hasClass("active") &&
        (calcContentHeight += $("#intro>.wrapper").outerHeight()),
    calcContentHeight > $("#mainContainer.platform").outerHeight() &&
      ($("#mainContainer.platform").addClass("toosmall"),
      1 === e && $(window).width() < 500 && $("html, body").scrollTop(0)));
}
var speed,
  traffic,
  heavypercent,
  inclination,
  leftsideparking,
  rightsideparking,
  leftsidepedestrians,
  rightsidepedestrians,
  leftsidepedestrianschosen,
  rightsidepedestrianschosen,
  roadwidth,
  leftside = 0,
  rightside = 0,
  direction,
  leftsideparkingchosen,
  rightsideparkingchosen,
  leftmagicside,
  rightmagicside,
  roadchosen,
  parkingsolutions,
  leftsideadjacenttoroad,
  rightsideadjacenttoroad,
  leftmarginneeded,
  rightmarginneeded,
  onlyleftparking,
  onlyrightparking;
function buildRoad() {
  var t = [];
  ((t.left = 0), (t.right = 0), (t.center = 0));
  var e = [];
  for (i in ((e.left = $(
    "#simulator .block.left.chosen:not(.isparking, .isobstructing)",
  )),
  (e.right = $(
    "#simulator .block.right.chosen:not(.isparking, .isobstructing)",
  )),
  (e.center = $("#simulator #road.chosen, #simulator .parking.chosen")),
  e))
    e[i].each(function () {
      var e = parseFloat($(this).find(".dimensions").html().replace("m", ""));
      isNaN(e) || (void 0 !== t[i] ? (t[i] = t[i] + e) : (t[i] = e));
    });
  if (
    (void 0 !== t.left && (leftside = t.left),
    (roadwidth = t.center),
    void 0 !== t.right && (rightside = t.right),
    (leftsideparking = $("#simulator>.block.isparking.left").length),
    (rightsideparking = $("#simulator>.block.isparking.right").length),
    (leftsidepedestrians = $("#simulator>.block.ispedestrian.left").length),
    (rightsidepedestrians = $("#simulator>.block.ispedestrian.right").length),
    (leftsidepedestrianschosen = $(
      "#simulator>.block.ispedestrian.left.chosen",
    ).length),
    (rightsidepedestrianschosen = $(
      "#simulator>.block.ispedestrian.right.chosen",
    ).length),
    (leftsideparkingchosen = $(
      "#simulator>.block.isparking.left.chosen",
    ).length),
    (rightsideparkingchosen = $(
      "#simulator>.block.isparking.right.chosen",
    ).length),
    (parkingsolutions = 0),
    $("#simulator>.block.isparking:not(.chosen)").length &&
      (parkingsolutions = 1),
    (leftsideadjacent = 0),
    (rightsideadjacent = 0),
    (rightsideadjacenttoroad = leftsideadjacenttoroad = 0),
    $("#simulator .left.chosen:not(.isparking.parking):last")
      .next()
      .is(".left.chosen.isparking.parking, #road.chosen") &&
      (leftsideadjacent = 1),
    $("#simulator .right.chosen:not(.isparking.parking):first")
      .prev()
      .is(".right.chosen.isparking.parking, #road.chosen") &&
      (rightsideadjacent = 1),
    ($("#simulator .left.chosen:not(.isparking.parking):last")
      .next()
      .is("#road.chosen") ||
      ($("#road.chosen").length &&
        $("#simulator .left.isparking.parking.chosen").length &&
        $("#simulator .left.isparking.parking.chosen").prev().is(".chosen"))) &&
      (leftsideadjacenttoroad = 1),
    ($("#simulator .right.chosen:not(.isparking.parking):first")
      .prev()
      .is("#road.chosen") ||
      ($("#road.chosen").length &&
        $("#simulator .right.isparking.parking.chosen").length &&
        $("#simulator .right.isparking.parking.chosen")
          .next()
          .is(".chosen"))) &&
      (rightsideadjacenttoroad = 1),
    (rightmarginneeded = leftmarginneeded = 0),
    ($("#simulator .left.chosen").next().is(".parking:not(.chosen), #road") ||
      $(".left.parking.chosen").length) &&
      (leftmarginneeded = 1),
    ($("#simulator .right.chosen").prev().is(".parking:not(.chosen), #road") ||
      $(".right.parking.chosen").length) &&
      (rightmarginneeded = 1),
    (roadchosen = 0),
    $("#simulator #road").is(".chosen") && (roadchosen = 1),
    (rightmagicside = leftmagicside = 0),
    $("#simulator .left.isparking.chosen:not(.isobstructing)").length &&
      (leftmagicside = parseFloat(
        $("#simulator .left.isparking.chosen:not(.isobstructing) .dimensions")
          .html()
          .replace("m", ""),
      )),
    $("#simulator .right.isparking.chosen:not(.isobstructing)").length &&
      (rightmagicside = parseFloat(
        $("#simulator .right.isparking.chosen:not(.isobstructing) .dimensions")
          .html()
          .replace("m", ""),
      )),
    (onlyrightparking = onlyleftparking = 0),
    1 != $("#simulator .left.isparking.chosen").length ||
      1 != $("#simulator .left.chosen").length ||
      $("#road").is(".chosen") ||
      (onlyleftparking = leftmagicside),
    1 != $("#simulator .right.isparking.chosen").length ||
      1 != $("#simulator .right.chosen").length ||
      $("#road").is(".chosen") ||
      (onlyrightparking = rightmagicside),
    (simblocks = $("#simulator .block")),
    (totalwidth = 0),
    (smallestwidth = 0),
    simblocks.each(function (e, t) {
      ((mydim = $(this).find(".dimensions")),
        mydim.length &&
          ((mywidth = parseFloat(mydim.html().replace("m", ""))),
          (totalwidth += mywidth)));
    }),
    simblocks.each(function (e) {
      ((mydim = $(this).find(".dimensions")),
        mydim.length &&
          ((mywidth = parseFloat(mydim.html().replace("m", ""))),
          $(this).css(
            "width",
            Math.round((mywidth / totalwidth) * 100) + "%",
          )));
    }),
    simblocks.each(function (e) {
      $(this).is("#road") ||
        ((myrealwidth = $(this).find(".dimensions").innerWidth()),
        !isNaN(myrealwidth) &&
          null !== myrealwidth &&
          (myrealwidth < smallestwidth || 0 == smallestwidth) &&
          (smallestwidth = myrealwidth));
    }),
    smallestwidth &&
      (300 < smallestwidth && (smallestwidth = 150),
      $(".block:not(#road) img").css({
        width: smallestwidth + "px",
        height: 0.974 * smallestwidth + "px",
        marginLeft: -smallestwidth / 2,
      }),
      $("#road .trafficSide .car").css({
        width: 0.55 * smallestwidth + "px",
        height: 0.637 * smallestwidth * 0.55 + "px",
        paddingTop: "0",
        left: "50%",
        marginLeft: 0.275 * -smallestwidth,
      }),
      $("#road .trafficSide .bus").css({
        width: 0.55 * smallestwidth + "px",
        height: 1.05 * smallestwidth * 0.55 + "px",
        paddingTop: "0",
        left: "50%",
        marginLeft: 0.275 * -smallestwidth,
      }),
      $(
        "#road .leftTraffic .car:eq(2), #road .rightTraffic .car:eq(0), #road .leftTraffic .bus",
      ).css({ marginLeft: 0.4 * -smallestwidth }),
      $(
        "#road .leftTraffic .car:eq(0), #road .rightTraffic .car:eq(2), #road .rightTraffic .bus",
      ).css({ marginLeft: 0.15 * -smallestwidth }),
      $("#simulator .block").css(
        "backgroundSize",
        smallestwidth + "px " + 0.88 * smallestwidth + "px",
      )),
    $(window).width() <= 700 && $(".simscroll").length)
  )
    if (
      2 <= $("#simulator>.left").length ||
      2 <= $("#simulator>.right").length ||
      4 <= $("#simulator>.block:not(#fill_right, #fill_left)").length
    ) {
      $(".simscroll, #button_holder").addClass("isscrolling");
      var a = $("#simulator>.left").length - 1;
      a < 0 && (a = 0);
      var s = $("#simulator>.right").length - 1;
      (s < 0 && (s = 0),
        (csswidth = 100 + 25 * (a + s)),
        $("#simulator").css("width", csswidth + "%"));
    } else
      ($(".simscroll, #button_holder").removeClass("isscrolling"),
        $("#simulator").css("width", ""));
}
$(document).ready(function () {
  var r;
  function t() {
    ($(document).unbind("keyup"),
      TweenMax.to("#blockConstructor", 0.5, {
        delay: 1,
        background: "rgba(255,255,255,0)",
      }),
      TweenMax.staggerTo(
        "#buildingBlocks li:not(.inactive)",
        0.5,
        {
          delay: 0.05,
          scale: 0.5,
          opacity: 0,
          ease: Elastic.easeInOut,
          rotationZ: -30,
        },
        0.125,
        function () {
          ($("#blockConstructor").removeClass("active"),
            $("#buildingBlocks li").removeClass("flip"),
            $("#blockConstructor .inactive").removeClass("inactive"),
            TweenMax.set(
              "#buildingBlocks, #blockConstructor .blockVisual img, #blockConstructor #buildingBlocks>li, #blockConstructor .size",
              { clearProps: "all" },
            ),
            $("#blockConstructor input").val(""));
        },
      ));
  }
  ($(".numeric").keypress(function (e) {
    var t = [8, 9, 13, 35, 36, 37, 39].join(",").match(new RegExp(e.which));
    !e.which ||
      (48 <= e.which && e.which <= 57) ||
      (44 == e.which && !$(this).val().includes(",")) ||
      t ||
      (e.preventDefault(),
      (188 !== e.which && 110 !== e.which && 46 !== e.which) ||
        $(this).val().includes(",") ||
        $(this).val($(this).val() + ","));
  }),
    $(".numeric").on("keyup", function (e) {
      $(this).val(
        $(this)
          .val()
          .replace(/[^0-9.,]/g, ""),
      );
    }),
    $("#traffic_vol_custom_nr").on("keyup change", function () {
      traffic = parseFloat($(this).val());
    }),
    $(".subquestion>.calltoaction")
      .unbind("click")
      .click(function (e) {
        e.preventDefault();
        var t = $(this).prevAll("fieldset");
        if (
          !t.find("input:checked").length ||
          ("question_fieldset_car" === t.attr("id") &&
            $("#traffic_vol_custom").is(":checked") &&
            !$("#traffic_vol_custom_nr").val())
        )
          (TweenMax.set($(this).parent(), { clearProps: "x" }),
            TweenMax.to(
              $(this).parent(),
              0.5,
              { x: 20, ease: validationWiggle },
              0,
            ));
        else {
          t.attr("id") &&
            $("#road").hasClass("custom") &&
            ($("#road").removeClass("custom"),
            (newclass = "mid"),
            traffic < 300
              ? (newclass = "low")
              : 700 < traffic && (newclass = "high"),
            $("#road, .circulationVolume").addClass(newclass),
            $(".circulationVolume span b").text(traffic));
          var i = $(this).parent(),
            a = $(this).parent().next(".subquestion");
          if (a.length)
            TweenMax.to(i, 0.25, {
              opacity: 0,
              onComplete: function () {
                (i.removeClass("active"),
                  a.addClass("active"),
                  checkStepHeight(1),
                  TweenMax.from(a, 0.5, {
                    delay: 0.1,
                    opacity: 0,
                    ease: Back.easeOut,
                    x: "-20",
                  }));
              },
            });
          else {
            var s = $(".question.active"),
              n = s.next(".question");
            TweenMax.to(s, 0.25, {
              opacity: 0,
              onComplete: function () {
                (s.removeClass("active"),
                  n.addClass("active"),
                  checkStepHeight(1),
                  TweenMax.from(n, 0.5, {
                    opacity: 0,
                    ease: Back.easeOut,
                    x: "-20",
                  }),
                  "question_dimension" == n.attr("id") &&
                    $("#street_width").focus());
              },
            });
          }
        }
      }),
    TweenMax.fromTo(
      ".bg",
      0.5,
      { x: "-10%", opacity: 0 },
      { ease: Power2.easeOut, opacity: 0.15, x: "0%" },
    ),
    $("#mainContainer").hasClass("home") || checkStepHeight(0),
    TweenMax.fromTo(
      "#intro",
      0.75,
      { opacity: 0, x: "-20" },
      { opacity: 1, x: 0, ease: Power2.easeOut },
    ),
    $("#intro .calltoaction").click(function (e) {
      (e.preventDefault(),
        TweenMax.to("#intro", 0.25, {
          opacity: 0,
          onComplete: function () {
            ($("#intro").removeClass("active"),
              TweenMax.set("#intro", { clearProps: "all" }),
              $("#streetType").addClass("active"),
              $(".question:first").addClass("active"),
              checkStepHeight(1),
              TweenMax.fromTo(
                "#streetType",
                0.5,
                { opacity: 0, x: "-20" },
                {
                  opacity: 1,
                  ease: Back.easeOut,
                  x: 0,
                  onComplete: function () {
                    TweenMax.set("#streetType", { clearProps: "all" });
                  },
                },
              ));
          },
        }));
    }),
    $(".question .backbt").click(function (e) {
      (e.preventDefault(),
        (curEl = $(this).parentsUntil(".question").parent(".question")),
        (prevEl = curEl.prev(".question")));
      var t = !1;
      (prevEl.length || ((prevEl = $("#intro")), (t = !0)),
        TweenMax.to(curEl, 0.25, {
          opacity: 0,
          onComplete: function () {
            (curEl.removeClass("active"),
              TweenMax.set(curEl, { clearProps: "all" }),
              t && $("#streetType").removeClass("active"),
              prevEl.addClass("active"),
              checkStepHeight(1),
              TweenMax.fromTo(
                prevEl,
                0.5,
                { opacity: 0, x: "-20" },
                { opacity: 1, ease: Back.easeOut, x: 0 },
              ));
          },
        }));
    }),
    $("#question_dimension .calltoaction").click(function (e) {
      e.preventDefault();
      var t = parseFloat($("#street_width").val().replace(",", "."));
      if (isNaN(t))
        TweenMax.to(
          $("#street_width_label"),
          0.5,
          { x: 20, ease: validationWiggle },
          0,
        );
      else {
        var i = $(".question.active"),
          a = i.next(".question");
        (TweenMax.to(i, 0.25, {
          opacity: 0,
          onComplete: function () {
            (i.removeClass("active"),
              a.addClass("active"),
              $("#simContainer").addClass("active"),
              checkStepHeight(1),
              TweenMax.from([$("#simContainer"), a], 0.5, {
                opacity: 0,
                ease: Back.easeOut,
                x: "-20",
              }));
          },
        }),
          $("#road .dimensions").text(t + " m"),
          (roadwidth = t),
          buildRoad());
      }
    }),
    $("#skipSpeed").on("click", function (e) {
      (e.preventDefault(),
        $('.setter[data-value="speed_' + speed + '"]').trigger("click"));
    }),
    $("#skipDirection").on("click", function (e) {
      (e.preventDefault(), $('.setter[data-value="double"]').trigger("click"));
    }),
    $(".options a").click(function (e) {
      e.preventDefault();
      var t = $(this),
        i = $(this)
          .parentsUntil(".options")
          .parent()
          .find("li")
          .not($(this).parent());
      (i.removeClass("ischoice"), t.parent().addClass("ischoice"));
      var a = i.find("img");
      (TweenMax.to(
        t.find("img"),
        0.25,
        {
          transformOrigin: "center center",
          scale: 1.1,
          opacity: 1,
          ease: Back.easeOut,
        },
        0.15,
      ),
        TweenMax.to(a, 0.25, {
          scale: 0.9,
          ease: Back.easeOut,
          opacity: 0.3,
          onComplete: function () {
            TweenMax.set([a, t.find("img")], { clearProps: "all" });
          },
        }));
    }),
    $(".setter").click(function (e) {
      e.preventDefault();
      var t = $(this).data("input"),
        a = $(this).data("value");
      ("carriageway" == t
        ? ($("#road, #simulator, .circulationSense").removeClass(
            "single double pedestrian",
          ),
          $(".circulationSense, #road, #simulator").addClass(a),
          "double" != (direction = a) ||
            $("#question_vitesse").hasClass("iterating") ||
            $('.setter[data-value="speed_70"]').parent().addClass("active"),
          "single" == direction &&
            $('.setter[data-value="speed_70"]').parent().removeClass("active"))
        : "speed" == t &&
          ($("#road").removeClass(
            "speed_20 speed_30 speed_40 speed_50 speed_70",
          ),
          $("#road").addClass(a),
          $(".speedLimit img").attr("src", $(this).find("img").attr("src")),
          (speed = parseInt(a.replace("speed_", ""))),
          70 == (speedlabel = speed) && (speedlabel = "70-90"),
          $(".speedLimit span b").text(speedlabel)),
        "pedestrian" != a
          ? $("#question_vitesse").hasClass("iterating")
            ? $("#question_vitesse").hasClass("active")
              ? ((curStep = $("#question_vitesse")),
                (nextStep = $("#question_constructor")),
                TweenMax.to(curStep, 0.25, {
                  opacity: 0,
                  onComplete: function () {
                    (curStep.removeClass("active"),
                      TweenMax.set(curStep, { clearProps: "all" }),
                      nextStep.addClass("active"),
                      $("#simContainer").addClass("active"),
                      checkStepHeight(1),
                      TweenMax.from([$("#simContainer"), nextStep], 0.5, {
                        opacity: 0,
                        ease: Back.easeOut,
                        x: "-20",
                        onComplete: function () {
                          TweenMax.set([$("#simContainer"), nextStep], {
                            clearProps: "all",
                          });
                        },
                      }));
                  },
                }))
              : 30 == speed
                ? ((curStep = $("#question_circulation")),
                  (nextStep = $("#question_constructor")),
                  TweenMax.to(curStep, 0.25, {
                    opacity: 0,
                    onComplete: function () {
                      (curStep.removeClass("active"),
                        TweenMax.set(curStep, { clearProps: "all" }),
                        nextStep.addClass("active"),
                        $("#simContainer").addClass("active"),
                        checkStepHeight(1),
                        TweenMax.from([$("#simContainer"), nextStep], 0.5, {
                          opacity: 0,
                          ease: Back.easeOut,
                          x: "-20",
                          onComplete: function () {
                            TweenMax.set([$("#simContainer"), nextStep], {
                              clearProps: "all",
                            });
                          },
                        }));
                    },
                  }))
                : ((curStep = $("#question_circulation")),
                  (nextStep = $("#question_vitesse")),
                  TweenMax.to(curStep, 0.25, {
                    opacity: 0,
                    onComplete: function () {
                      (curStep.removeClass("active"),
                        TweenMax.set(curStep, { clearProps: "all" }),
                        nextStep.addClass("active"),
                        checkStepHeight(1),
                        TweenMax.from(nextStep, 0.5, {
                          opacity: 0,
                          ease: Back.easeOut,
                          x: "-20",
                          onComplete: function () {
                            TweenMax.set(nextStep, { clearProps: "all" });
                          },
                        }));
                    },
                  }))
            : ((curStep = $(this).parentsUntil(".question").parent()),
              (nextStep = curStep.next(".question")),
              !curStep.find(".options").length ||
              (curStep.find(".options").length &&
                curStep.find(".options li.ischoice").length)
                ? TweenMax.to(curStep, 0.25, {
                    opacity: 0,
                    onComplete: function () {
                      (curStep.removeClass("active"),
                        TweenMax.set(curStep, { clearProps: "all" }),
                        nextStep.addClass("active"),
                        checkStepHeight(1),
                        TweenMax.from(nextStep, 0.5, {
                          opacity: 0,
                          ease: Back.easeOut,
                          x: "-20",
                        }));
                    },
                  })
                : TweenMax.to(
                    curStep,
                    0.5,
                    { x: 20, ease: validationWiggle },
                    0,
                  ))
          : calculateSimulation({
              inputs: { direction: direction },
              render: function (e) {
                if (
                  (TweenMax.set("#question_selector", { clearProps: "all" }),
                  1 == e.success)
                ) {
                  ($(".calltoaction.doIteration").remove(),
                    TweenMax.to("#mainContainer", 0.7, {
                      backgroundColor: "#d4d4d4",
                    }),
                    $("#simContainer, .question").removeClass("active"),
                    $("#responses").addClass("active"),
                    TweenMax.fromTo(
                      "#responses",
                      0.5,
                      { opacity: 0, x: "-20" },
                      { opacity: 1, ease: Back.easeOut, x: 0 },
                    ));
                  renderBrochures(e.solutions);
                  ($("#mainContainer").addClass("scroll"),
                    TweenMax.set("#question_selector", { clearProps: "all" }));
                }
              },
            }));
    }),
    $('input[name="traffic_vol"]').click(function (e) {
      ($("#road, .circulationVolume").removeClass("mid high low custom"),
        $("#road, .circulationVolume").addClass($(this).val()),
        $("#traffic_vol_custom_nr_label").removeClass("active"),
        "low" == $(this).val() &&
          ($("#question_thumb_car img").attr("src", siteurl + "/img/car.svg"),
          (traffic = 150),
          $(".circulationVolume span b").text("<300")),
        "mid" == $(this).val() &&
          ($("#question_thumb_car img").attr("src", siteurl + "/img/car_2.svg"),
          (traffic = 450),
          $(".circulationVolume span b").text("300-700")),
        "high" == $(this).val() &&
          ($("#question_thumb_car img").attr("src", siteurl + "/img/car_3.svg"),
          (traffic = 800),
          $(".circulationVolume span b").text(">700")),
        "custom" == $(this).val()
          ? ($("#question_thumb_car img").attr("src", siteurl + "/img/car.svg"),
            $("#traffic_vol_custom_nr_label").addClass("active"))
          : $("#traffic_vol_custom_nr").val(""));
    }),
    $('input[name="truck_percent"]').click(function (e) {
      ($("#road").removeClass("trucks"),
        $(".heavyLoad").removeClass("high low"),
        "low" == $(this).val() &&
          ($(".heavyLoad").addClass("low"),
          $("#question_thumb_bus img").attr(
            "src",
            siteurl + "/img/truck_opaque.svg",
          ),
          (heavypercent = 0)),
        "high" == $(this).val() &&
          ($(".heavyLoad").addClass("high"),
          $("#road").addClass("trucks"),
          $("#question_thumb_bus img").attr(
            "src",
            siteurl + "/img/bus_truck_2.svg",
          ),
          (heavypercent = 5)));
    }));
  function a(e) {
    var t = [],
      a = ["isobstructing", "isparking", "ispedestrian"];
    for (i in a)
      $("#simulator .block." + r + "." + a[i]).length &&
        t.push("#blockConstructor ." + a[i]);
    return (
      $("#simulator .block." + r).length &&
        t.push("#blockConstructor .isparking"),
      $("#simulator .block." + r + ":not(.isparking, .isobstructing)").length &&
        $("#simulator .block." + r + ".isobstructing").length &&
        t.push("#blockConstructor .isobstructing"),
      $("#simulator .block." + r + ":not(.isparking, .isobstructing)").length &&
        $("#simulator .block." + r + ".isobstructing").length &&
        !$("#simulator .block." + r + ".isparking.isobstructing").length &&
        (("left" == r &&
          $("#simulator .block." + r + ".isobstructing:first").index() <
            $(
              "#simulator .block." + r + ":not(.isparking, .isobstructing)",
            ).index()) ||
          ("right" == r &&
            $("#simulator .block." + r + ".isobstructing:last").index() >
              $(
                "#simulator .block." + r + ":not(.isparking, .isobstructing)",
              ).index())) &&
        (t.push("#blockConstructor .iswhitespace"),
        t.push("#blockConstructor .ispedestrian")),
      t
    );
  }
  function s() {
    $("#add_right, #add_left")
      .unbind("click")
      .click(function (e) {
        (e.preventDefault(),
          $(this).hasClass("active") &&
            ($("#blockConstructor .inactive").removeClass("inactive"),
            (r = $(this).attr("id").replace("add_", "")),
            (deniedBlocks = a()),
            deniedBlocks.length &&
              $(deniedBlocks.join(",")).addClass("inactive"),
            $("#blockConstructor").addClass("active"),
            TweenMax.to("#blockConstructor", 1, {
              background: "rgba(255,255,255,.95)",
            }),
            "right" == r
              ? ($(
                  "#buildingBlocks li.isobstructing.isparking .blockVisual img",
                ).attr("src", siteurl + "/img/block_parking_new_left_2.svg"),
                $(
                  "#buildingBlocks li.isparking:not(.isobstructing) .blockVisual img",
                ).attr("src", siteurl + "/img/block_parking_new_left.svg"))
              : ($(
                  "#buildingBlocks li.isobstructing.isparking .blockVisual img",
                ).attr("src", siteurl + "/img/block_parking_new_2.svg"),
                $(
                  "#buildingBlocks li.isparking:not(.isobstructing) .blockVisual img",
                ).attr("src", siteurl + "/img/block_parking_new.svg")),
            TweenMax.staggerTo(
              "#buildingBlocks li:not(.inactive)",
              0.75,
              { scale: 1, opacity: 1, ease: Elastic.easeInOut, rotationZ: 0 },
              0.125,
            ),
            $(document).bind("keyup", function (e) {
              27 == e.keyCode && t();
            })));
      });
  }
  function l() {
    $(".editbt")
      .unbind("click")
      .bind("click", function (e) {
        e.preventDefault();
        var i = $(this).parent();
        ($("#dimensionEditor .desc strong").text(i.find(".type").text()),
          $("#dimensionEditor input").val(
            i
              .find(".dimensions")
              .html()
              .replace("m", "")
              .replace(" ", "")
              .replace(".", ","),
          ),
          $("#dimensionEditor").addClass("active"),
          TweenMax.to("#dimensionEditor", 1, {
            background: "rgba(255,255,255,.95)",
          }),
          TweenMax.to(
            "#dimensionBox",
            0.75,
            { scale: 1, opacity: 1, ease: Elastic.easeInOut, rotationZ: 0 },
            0.125,
          ),
          $(".dimensionConfirm")
            .unbind("click")
            .click(function (e) {
              e.preventDefault();
              var t = parseFloat(
                $("#dimensionEditor input").val().replace(",", "."),
              );
              isNaN(t)
                ? TweenMax.to(
                    $("#dimensionBox"),
                    0.5,
                    { x: 20, ease: validationWiggle },
                    0,
                  )
                : (i.find(".dimensions").text(t + " m"),
                  TweenMax.to(
                    "#dimensionBox",
                    0.75,
                    {
                      scale: 0.5,
                      opacity: 0,
                      ease: Elastic.easeInOut,
                      rotationZ: -30,
                    },
                    0.125,
                  ),
                  TweenMax.to("#dimensionEditor", 1, {
                    delay: 0.25,
                    background: "rgba(255,255,255,0)",
                    onComplete: function () {
                      ($("#dimensionEditor").removeClass("active"),
                        $("#dimensionEditor .desc strong").text(""),
                        $("#dimensionEditor input").val(""),
                        TweenMax.set("#dimensionEditor, #dimensionBox", {
                          clearProps: "all",
                        }));
                    },
                  }),
                  buildRoad());
            }));
      });
  }
  function c() {
    deniedBlocks = a();
    var e = $("#buildingBlocks li:not(" + deniedBlocks.join(", ") + ")").length,
      t = $("#add_" + r).hasClass("active");
    !e && t
      ? $("#add_" + r).removeClass("active")
      : e && !t && $("#add_" + r).addClass("active");
  }
  (s(),
    $("#street_width").on("keypress", function (e) {
      13 == e.keyCode &&
        $("#question_dimension .calltoaction").trigger("click");
    }),
    $("#traffic_vol_custom_nr").on("keypress", function (e) {
      13 == e.keyCode && $("#question_volume .calltoaction").trigger("click");
    }),
    $("#dimensionBox input").on("keypress", function (e) {
      13 == e.keyCode && $("#dimensionBox .calltoaction").trigger("click");
    }),
    l(),
    $("#blockConstructor").click(function (e) {
      $(e.target).is(
        "#blockConstructor, #blockConstructor>div, #blockConstructor>div>div",
      ) && t();
    }),
    $("#dimensionEditor").click(function (e) {
      $(e.target).is(
        "#dimensionEditor, #dimensionEditor>div, #dimensionEditor>div>div",
      ) &&
        (TweenMax.to(
          "#dimensionBox",
          0.75,
          { scale: 0.5, opacity: 0, ease: Elastic.easeInOut, rotationZ: -30 },
          0.125,
        ),
        TweenMax.to("#dimensionEditor", 1, {
          delay: 0.25,
          background: "rgba(255,255,255,0)",
          onComplete: function () {
            ($("#dimensionEditor").removeClass("active"),
              $("#dimensionEditor").val(""),
              TweenMax.set("#dimensionEditor, #dimensionBox", {
                clearProps: "all",
              }));
          },
        }));
    }),
    $("#allToggle").on("click", function (e) {
      (e.preventDefault(),
        $(
          "#simulator .block:not(.isobstructing, #fill_left, #fill_right)",
        ).addClass("chosen"),
        buildRoad());
    }),
    $("#mainContainer form, #dimensionEditor, #blockConstructor form").on("submit", function (e) {
      e.preventDefault();
    }),
    $("#simContainer .backbt").click(function (e) {
      (e.preventDefault(),
        $("#simulator").hasClass("choice")
          ? (30 == speed &&
              "single" == direction &&
              $("#simContainer .backbt").hide(),
            $("#allToggle").removeClass("active"),
            $("#simulator, #button_holder, .recap").removeClass("choice"),
            TweenMax.to("#question_selector", 0.25, {
              opacity: 0,
              onComplete: function () {
                ($("#question_selector").removeClass("active"),
                  TweenMax.set("#question_selector", { clearProps: "all" }),
                  $("#question_constructor").addClass("active"),
                  TweenMax.from("#question_constructor", 0.5, {
                    delay: 0.1,
                    opacity: 0,
                    ease: Back.easeOut,
                    x: "-20",
                    onComplete: function () {},
                  }));
              },
            }),
            $("#add_left, #add_right").removeClass("nochoice"),
            $("#add_left, #add_right").unbind("click"),
            s(),
            $(
              "#simulator .block:not(.isobstructing, #fill_left, #fill_right)",
            ).unbind("click"),
            checkStepHeight(1))
          : ((curEl = $("#question_constructor, #simContainer")),
            $("#question_vitesse").hasClass("iterating")
              ? (prevEl = $("#question_vitesse"))
              : (prevEl = $("#question_dimension")),
            TweenMax.to(curEl, 0.25, {
              opacity: 0,
              onComplete: function () {
                (curEl.removeClass("active"),
                  TweenMax.set(curEl, { clearProps: "all" }),
                  prevEl.addClass("active"),
                  checkStepHeight(1),
                  TweenMax.fromTo(
                    prevEl,
                    0.5,
                    { opacity: 0, x: "-20" },
                    {
                      opacity: 1,
                      ease: Back.easeOut,
                      x: 0,
                      onComplete: function () {},
                    },
                  ));
              },
            })));
    }),
    $("#simSubmit").click(function (e) {
      (e.preventDefault(),
        $("#simulator").hasClass("choice")
          ? ($("#allToggle").removeClass("active"),
            calculateSimulation({
              inputs: {
                speed: speed,
                traffic: traffic,
                heavypercent: heavypercent,
                leftsideparking: leftsideparking,
                rightsideparking: rightsideparking,
                roadwidth: roadwidth,
                leftside: leftside,
                rightside: rightside,
                direction: direction,
                leftsidepedestrians: leftsidepedestrians,
                rightsidepedestrians: rightsidepedestrians,
                leftsidepedestrianschosen: leftsidepedestrianschosen,
                rightsidepedestrianschosen: rightsidepedestrianschosen,
                leftsideparkingchosen: leftsideparkingchosen,
                rightsideparkingchosen: rightsideparkingchosen,
                leftsideadjacent: leftsideadjacent,
                rightsideadjacent: rightsideadjacent,
                leftsideadjacenttoroad: leftsideadjacenttoroad,
                rightsideadjacenttoroad: rightsideadjacenttoroad,
                roadchosen: roadchosen,
                leftmagicside: leftmagicside,
                rightmagicside: rightmagicside,
                parkingsolutions: parkingsolutions,
                leftmarginneeded: leftmarginneeded,
                rightmarginneeded: rightmarginneeded,
                onlyleftparking: onlyleftparking,
                onlyrightparking: onlyrightparking,
              },
              render: function (e) {
                if (
                  (TweenMax.set("#question_selector", { clearProps: "all" }),
                  $("#simulator, #button_holder, .recap").removeClass("choice"),
                  $("#add_left, #add_right").removeClass("nochoice"),
                  s(),
                  1 == e.success)
                ) {
                  (TweenMax.to("#mainContainer", 0.7, {
                    backgroundColor: "#d4d4d4",
                  }),
                    $("#simContainer, .question").removeClass("active"),
                    $("#responses").addClass("active"),
                    TweenMax.fromTo(
                      "#responses",
                      0.5,
                      { opacity: 0, x: "-20" },
                      { opacity: 1, ease: Back.easeOut, x: 0 },
                    ));
                  renderBrochures(e.solutions);
                  ($("#mainContainer").addClass("scroll"),
                    TweenMax.set("#question_selector", { clearProps: "all" }));
                } else
                  ($("#simContainer, .question").removeClass("active"),
                    $("#noresponses").addClass("active"),
                    TweenMax.fromTo(
                      "#noresponses",
                      0.5,
                      { opacity: 0, x: "-20" },
                      { opacity: 1, ease: Back.easeOut, x: 0 },
                    ));
              },
            }))
          : ($("#allToggle").addClass("active"),
            $("#simulator, #button_holder, .recap").addClass("choice"),
            $("#simContainer .backbt").show(),
            TweenMax.to("#question_constructor", 0.25, {
              opacity: 0,
              onComplete: function () {
                ($("#question_constructor").removeClass("active"),
                  TweenMax.set("#question_constructor", { clearProps: "all" }),
                  $("#question_selector").addClass("active"),
                  checkStepHeight(1),
                  TweenMax.from("#question_selector", 0.5, {
                    delay: 0.1,
                    opacity: 0,
                    ease: Back.easeOut,
                    x: "-20",
                    onComplete: function () {},
                  }));
              },
            }),
            $("#add_left, #add_right").addClass("nochoice"),
            $("#add_left, #add_right").unbind("click"),
            $("#simulator .block:not(.isobstructing, #fill_left, #fill_right)")
              .unbind("click")
              .click(function () {
                ($(this).toggleClass("chosen"), buildRoad());
              })));
    }),
    $(".doRestart").click(function (e) {
      (e.preventDefault(), location.reload());
    }),
    $(".doIteration").click(function (e) {
      (e.preventDefault(),
        TweenMax.to("#mainContainer", 0.7, { backgroundColor: "#ecbd27" }),
        TweenMax.to($("#noresponses.active, #responses.active"), 0.25, {
          opacity: 0,
          onComplete: function () {
            ($("#mainContainer").removeClass("scroll"),
              $("#noresponses.active, #responses.active").removeClass("active"),
              $(".options li").removeClass("active"),
              TweenMax.set(".options li", { clearProps: "all" }),
              $('.setter[data-input="speed"]').each(function (e) {
                parseFloat($(this).data("value").replace("speed_", "")) <
                  speed && $(this).parent().addClass("active");
              }),
              $("#question_circulation, #question_vitesse").addClass(
                "iterating",
              ),
              "double" == direction
                ? ($('.setter[data-value="single"]')
                    .parent()
                    .addClass("active"),
                  $("#question_circulation").addClass("active"),
                  TweenMax.to("#question_circulation", 0.25, {
                    opacity: 1,
                    ease: Back.easeOut,
                    x: 0,
                  }))
                : 30 < speed
                  ? ($("#question_vitesse").addClass("active"),
                    TweenMax.to("#question_vitesse", 0.25, {
                      opacity: 1,
                      ease: Back.easeOut,
                      x: 0,
                    }))
                  : ($("#simContainer, #question_constructor").addClass(
                      "active",
                    ),
                    TweenMax.from("#simContainer, #question_constructor", 0.5, {
                      opacity: 0,
                      ease: Back.easeOut,
                      x: "-20",
                    }),
                    $("#simContainer .backbt").hide()));
          },
        }));
    }),
    $("#buildingBlocks li a").click(function (e) {
      (e.preventDefault(),
        (testelopen = $("#buildingBlocks li.flip a")),
        testelopen.length &&
          (testelopen.parent().removeClass("flip"),
          TweenMax.to(testelopen.find(".size"), 0.5, { opacity: 1 }),
          TweenMax.to(testelopen.find("img"), 0.5, { opacity: 1 })));
      var i = $(this).parent(),
        a = $(this).find("img"),
        s = $(this).find(".size"),
        n = $(this).find(".blockConfirm"),
        o = $("#hiddenBlocks .block." + $(this).data("block"))[0].outerHTML;
      (i.addClass("flip"),
        TweenMax.to("#buildingBlocks li:not(.flip)", 0.5, {
          scale: 0.8,
          opacity: 0.5,
          ease: Back.easeInOut,
        }),
        TweenMax.to(i, 0.5, { scale: 1.2, ease: Back.easeInOut }),
        TweenMax.set(i, { opacity: 1 }),
        TweenMax.to(a, 0.5, { opacity: 0 }),
        TweenMax.to(s, 0.5, { delay: 0.2, opacity: 1 }),
        TweenMax.to(n, 0.5, { opacity: 1 }));
      var t = function (e) {
        13 == e.keyCode && n.trigger("click");
      };
      (s.find("input").focus(),
        s.find("input").unbind("keypress", t).bind("keypress", t),
        n.unbind("click").bind("click", function (e) {
          e.preventDefault();
          var t = parseFloat(
            $(this).parentsUntil(".flip").find("input").val().replace(",", "."),
          );
          isNaN(t)
            ? TweenMax.to(i, 0.5, { x: 20, ease: validationWiggle }, 0)
            : (TweenMax.to("#blockConstructor", 1, {
                delay: 1,
                background: "rgba(255,255,255,0)",
              }),
              TweenMax.staggerTo(
                "#buildingBlocks li",
                0.75,
                {
                  delay: 0.05,
                  scale: 0.5,
                  opacity: 0,
                  ease: Elastic.easeInOut,
                  rotationZ: -30,
                },
                0.125,
                function () {
                  if (
                    ($("#blockConstructor").removeClass("active"), "left" == r)
                  )
                    var e = $(o).insertAfter("#fill_left");
                  else e = $(o).insertBefore("#fill_right");
                  (e.find(".dimensions").text(t + "m"),
                    e.addClass(r),
                    $("#simulator .block." + r).length
                      ? $("#fill_" + r).removeClass("active")
                      : $("#fill_" + r).addClass("active"),
                    TweenMax.from(e, 1, {
                      opacity: 0,
                      onComplete: function () {
                        ($(".closebt")
                          .unbind("click")
                          .bind("click", function (e) {
                            e.preventDefault();
                            var t = $(this).parent();
                            ($(this).parent().hasClass("left") && (r = "left"),
                              $(this).parent().hasClass("right") &&
                                (r = "right"),
                              t.empty().remove(),
                              $("#simulator .block." + r).length
                                ? $("#fill_" + r).removeClass("active")
                                : $("#fill_" + r).addClass("active"),
                              c(),
                              buildRoad());
                          }),
                          l());
                      },
                    }),
                    TweenMax.set(
                      [
                        i,
                        a,
                        s,
                        n,
                        $("#blockConstructor"),
                        $("#buildingBlocks li"),
                      ],
                      { clearProps: "all" },
                    ),
                    $("#buildingBlocks li").removeClass("flip"),
                    $("#buildingBlocks li input").val(""),
                    buildRoad(),
                    c());
                },
              ));
        }));
    }));
});
