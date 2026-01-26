var Phaser;
var game = new Phaser.Game(800, 600, Phaser.AUTO, 'theGame');
var level = 1;
var enterGame = false;
var gameFlowCount = 0;
var finalcount = 0;
var thumbCount = 0;
var firstTime = true;
var bgmusic;
var pageNo = 0;
var isMuted = false;
var isMuted1 = false;
var loadState1 = false
var loadState2 = false
var loadState3 = false
var loadState4 = false
var loadState5 = false
var loadState6 = false
var loadState7 = false
var loadState8 = false
var loadState9 = false
var loadState10 = false
var loadState11 = false
var loadState12 = false
var loadState13 = false
var loadState14 = false
var loadState15 = false
var loadState16 = false
var loadState17 = false
var loadState18 = false
var loadState19 = false
var loadState20 = false
var loadState21 = false
var loadFinish = false;
var i = 0;
var j = 0;
var sno;
var moregames2, play2, ffck2, mute2, levelup2, ltitle1, next2, logo2, done2;
var bootState, Preload, LoaderPage, setFilenaming, Title1, LevelSelect, ThumbNail, EndScreen, DressUp, level2;
var sname;
game.state.add('boot', bootState);
game.state.add('preload', Preload);
game.state.add('titlescreen', Title1);
game.state.add('storyline', storyline);
game.state.add('levelselect', levelselect);
game.state.add('level1', level1);
game.state.add('level2', level2);
game.state.add('level3', level3);
game.state.add('level4', level4);
game.state.add('level5', level5);
game.state.add('level6', level6);
game.state.add('level7', level7);

game.state.add('thumb', thumb);
game.state.add('endscreen', endscreen);


game.state.add('storyline', storyline);
game.state.start('boot');
var canvas;

function exportCanvasAsPNG(id, fileName, dataUr) {
    var canvasElement = document.getElementById(id);
    var MIME_TYPE = "image/png";
    var imgURL = dataUr;
    var dlLink = document.createElement('a');
    dlLink.download = fileName;
    dlLink.href = imgURL;
    dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
    document.body.appendChild(dlLink);
    dlLink.click();
    document.body.removeChild(dlLink);
}
var gameName = 'bff-witchy-transformation';
var domainName = document.referrer;
if (domainName == "") {
    domainName = window.location.href;
}
var domain_parts = domainName.split("://");
var domain_subparts = domain_parts[1].split("/");
var hostNames = domain_subparts[0];
var mainUrl = "//cutedressup.com/"
var site = 'cutedressup';
var faceUrl = "//www.facebook.com/Cutedressupcom-104797954428421";
var instaUrl = "//www.instagram.com/cutedressup_games/";
var youtbUrl = "//www.youtube.com/channel/UCgAJF2VXCcF7EBgixvVRXMQ";
var tweetUrl = "//twitter.com/Cutedressup1";
var playUrl = "//play.google.com/store/apps/dev?id=7292217053663350899";
var logoUrl = mainUrl + "?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=logo";

var THUMB_1 = "https://cutedressup.com/game/princess-hello-halloween/?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=thumb1";
var THUMB_2 = "https://cutedressup.com/game/bigmax-happy-halloween/?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=thumb2";
var THUMB_3 = "https://cutedressup.com/game/princess-ready-for-adventures-date/?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=thumb3";
var THUMB_4 = "https://cutedressup.com/game/bff-attractive-autumn-style/?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=thumb4";
var mGamesLink = mainUrl + "?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=more_games";
var loaderlogolink = mainUrl + "?utm_campaign=" + gameName + "&utm_source=" + hostNames + "&utm_medium=game_referral&utm_content=preloader_logo";


function myResumeGameFunction() {
    game.paused = false;
    if (!isMuted) {
        music.resume()
        mute2.frame = 0;
    } else {
        music.pause()
        mute2.frame = 1;
    }
}
