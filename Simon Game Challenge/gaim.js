for (var i = 0; i < 2; i++) {
  $("h1").fadeOut().fadeIn();
}
var level = 0;
function randomNum() {
  var randomNum = Math.floor(Math.random() * 4);
  level = level + 1;
  if (level > 0) {
    $("h1").text("LEVEL: " + level);
  }
  idflash(randomNum);
  return randomNum;
}
function wrong() {
  var wrongAudio = new Audio("sounds/wrong.mp3");
  wrongAudio.play();
  $("body").addClass("game-over");
  setTimeout(function () {
    $("body").removeClass("game-over");
  }, 200);
  $("h1").text("Game Over, Press any key to resart").slideUp(100).slideDown();
  $(document).click(function () {
    $(document).keydown(function () {
      location.reload(true);
    });
  });
}
function playSound(randomChosenColor) {
  switch (randomChosenColor) {
    case "red":
      var sound = new Audio("sounds/red.mp3");
      sound.play();
      break;
    case "green":
      var sound = new Audio("sounds/green.mp3");
      sound.play();
      break;
    case "blue":
      var sound = new Audio("sounds/blue.mp3");
      sound.play();
      break;
    case "yellow":
      var sound = new Audio("sounds/yellow.mp3");
      sound.play();
      break;

    default:
      console.log(this);
      break;
  }
}
function anim(animId) {
  $(`#${animId}`).addClass("pressed");
  setTimeout(function () {
    $(`#${animId}`).removeClass("pressed");
  }, 150);
}
var gamePattern = [];
function idflash(randomNum) {
  var buttonColors = ["red", "blue", "green", "yellow"];
  var randomChosenColor = buttonColors[randomNum];

  gamePattern.push(randomChosenColor);
  $(`#${randomChosenColor}`).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColor);
  console.log("gamepattern " + gamePattern);
  return randomChosenColor;
}

$(document).one("keydown", function () {
  var clickedId = [];
  randomNum();

  $(".btn").click(function (e) {
    anim(this.id);
    playSound(e.target.id);
    clickedId.push(this.id);

    if (gamePattern.toString() == clickedId.toString()) {
      clickedId = [];
      setTimeout(function () {
        randomNum();
      }, 500);
    } else {
      for (let i = 0; i < clickedId.length; i++) {
        if (clickedId[i] !== gamePattern[i]) {
          wrong();
        }
      }
    }

    console.log(clickedId.toString() + "clicked id");
    console.log(gamePattern);
  });
});
// function work(x) {
//   $(" ' #" + x.id + " ' ").toggleClass("pressed");

//   switch (x.id) {
//     case red:
//       var sound = new Audio("sounds/red.mp3");
//       sound.play();
//       break;
//     case green:
//       var sound = new Audio("sounds/green.mp3");
//       sound.play();
//       break;
//     case blue:
//       var sound = new Audio("sounds/blue.mp3");
//       sound.play();
//       break;
//     case yellow:
//       var sound = new Audio("sounds/yellow.mp3");
//       sound.play();
//       break;

//     default:
//       console.log(this);
//       break;
//   }
// }

// $(document).keydown(function () {
//   var randomNumArray = [];
//   randomNumArray.push(randomNum());

//   for (var i = 0; i < randomNumArray.length ) {
//     var fnum = randomNumArray[i];
//     $(".btn")[fnum].toggleClass("pressed").work(this);
//     // $(".btn")[randomNumArray][i].addClass("pressed").work(id);
//     $(".btn").on("click", function (e) {
//       for (let num = 0; num < randomNumArray; ) {
//         if (this.id == randomNumArray[num].id) {
//           num++;
//           $("'#" + this.id + "'")
//             .toggleClass(pressed)
//             .work(this);
//         }
//       }
//       i++;
//     });
//     randomNumArray.push(randomNum());
//   }
// });
