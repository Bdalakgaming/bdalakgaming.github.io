gdjs.stage9_95clickerCode = {};
gdjs.stage9_95clickerCode.localVariables = [];
gdjs.stage9_95clickerCode.idToCallbackMap = new Map();
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects1= [];
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects2= [];
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects3= [];
gdjs.stage9_95clickerCode.GDoldmObjects1= [];
gdjs.stage9_95clickerCode.GDoldmObjects2= [];
gdjs.stage9_95clickerCode.GDoldmObjects3= [];
gdjs.stage9_95clickerCode.GDtrahObjects1= [];
gdjs.stage9_95clickerCode.GDtrahObjects2= [];
gdjs.stage9_95clickerCode.GDtrahObjects3= [];
gdjs.stage9_95clickerCode.GDboomObjects1= [];
gdjs.stage9_95clickerCode.GDboomObjects2= [];
gdjs.stage9_95clickerCode.GDboomObjects3= [];
gdjs.stage9_95clickerCode.GDsplashObjects1= [];
gdjs.stage9_95clickerCode.GDsplashObjects2= [];
gdjs.stage9_95clickerCode.GDsplashObjects3= [];
gdjs.stage9_95clickerCode.GDbackgroundObjects1= [];
gdjs.stage9_95clickerCode.GDbackgroundObjects2= [];
gdjs.stage9_95clickerCode.GDbackgroundObjects3= [];
gdjs.stage9_95clickerCode.GDoverlayObjects1= [];
gdjs.stage9_95clickerCode.GDoverlayObjects2= [];
gdjs.stage9_95clickerCode.GDoverlayObjects3= [];
gdjs.stage9_95clickerCode.GDwhiteflashObjects1= [];
gdjs.stage9_95clickerCode.GDwhiteflashObjects2= [];
gdjs.stage9_95clickerCode.GDwhiteflashObjects3= [];
gdjs.stage9_95clickerCode.GDmenashObjects1= [];
gdjs.stage9_95clickerCode.GDmenashObjects2= [];
gdjs.stage9_95clickerCode.GDmenashObjects3= [];
gdjs.stage9_95clickerCode.GDstage1backObjects1= [];
gdjs.stage9_95clickerCode.GDstage1backObjects2= [];
gdjs.stage9_95clickerCode.GDstage1backObjects3= [];
gdjs.stage9_95clickerCode.GDDisq1Objects1= [];
gdjs.stage9_95clickerCode.GDDisq1Objects2= [];
gdjs.stage9_95clickerCode.GDDisq1Objects3= [];
gdjs.stage9_95clickerCode.GDDisq2Objects1= [];
gdjs.stage9_95clickerCode.GDDisq2Objects2= [];
gdjs.stage9_95clickerCode.GDDisq2Objects3= [];
gdjs.stage9_95clickerCode.GDDisq3Objects1= [];
gdjs.stage9_95clickerCode.GDDisq3Objects2= [];
gdjs.stage9_95clickerCode.GDDisq3Objects3= [];
gdjs.stage9_95clickerCode.GDD9Objects1= [];
gdjs.stage9_95clickerCode.GDD9Objects2= [];
gdjs.stage9_95clickerCode.GDD9Objects3= [];
gdjs.stage9_95clickerCode.GDStageTimerTextObjects1= [];
gdjs.stage9_95clickerCode.GDStageTimerTextObjects2= [];
gdjs.stage9_95clickerCode.GDStageTimerTextObjects3= [];
gdjs.stage9_95clickerCode.GDbackgdayObjects1= [];
gdjs.stage9_95clickerCode.GDbackgdayObjects2= [];
gdjs.stage9_95clickerCode.GDbackgdayObjects3= [];
gdjs.stage9_95clickerCode.GDscoreclockObjects1= [];
gdjs.stage9_95clickerCode.GDscoreclockObjects2= [];
gdjs.stage9_95clickerCode.GDscoreclockObjects3= [];
gdjs.stage9_95clickerCode.GDStageScoreTextObjects1= [];
gdjs.stage9_95clickerCode.GDStageScoreTextObjects2= [];
gdjs.stage9_95clickerCode.GDStageScoreTextObjects3= [];
gdjs.stage9_95clickerCode.GDhadalObjects1= [];
gdjs.stage9_95clickerCode.GDhadalObjects2= [];
gdjs.stage9_95clickerCode.GDhadalObjects3= [];
gdjs.stage9_95clickerCode.GDstartgameObjects1= [];
gdjs.stage9_95clickerCode.GDstartgameObjects2= [];
gdjs.stage9_95clickerCode.GDstartgameObjects3= [];
gdjs.stage9_95clickerCode.GDmenubuttonObjects1= [];
gdjs.stage9_95clickerCode.GDmenubuttonObjects2= [];
gdjs.stage9_95clickerCode.GDmenubuttonObjects3= [];
gdjs.stage9_95clickerCode.GDback2menuObjects1= [];
gdjs.stage9_95clickerCode.GDback2menuObjects2= [];
gdjs.stage9_95clickerCode.GDback2menuObjects3= [];
gdjs.stage9_95clickerCode.GDmenubannerObjects1= [];
gdjs.stage9_95clickerCode.GDmenubannerObjects2= [];
gdjs.stage9_95clickerCode.GDmenubannerObjects3= [];


gdjs.stage9_95clickerCode.mapOfGDgdjs_9546stage9_959595clickerCode_9546GDoldmObjects1Objects = Hashtable.newFrom({"oldm": gdjs.stage9_95clickerCode.GDoldmObjects1});
gdjs.stage9_95clickerCode.mapOfGDgdjs_9546stage9_959595clickerCode_9546GDoldmObjects1Objects = Hashtable.newFrom({"oldm": gdjs.stage9_95clickerCode.GDoldmObjects1});
gdjs.stage9_95clickerCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage9_95clickerCode.GDStageScoreTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageScoreTextObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageScoreTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()));
}
}
}

}


};gdjs.stage9_95clickerCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(8).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage9_95clickerCode.GDStageScoreTextObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(8).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ClickStageTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageScoreTextObjects2[i].getBehavior("Text").setText("מבחן פעיל");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {

{ //Subevents
gdjs.stage9_95clickerCode.eventsList0(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.stage9_95clickerCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() - 2 * Math.floor(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2) == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.stage9_95clickerCode.GDboomObjects1, gdjs.stage9_95clickerCode.GDboomObjects2);

{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects2.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects2.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ComicEffectTimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() - 2 * Math.floor(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2) == 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage9_95clickerCode.GDtrahObjects1 */
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ComicEffectTimer");
}
}

}


};gdjs.stage9_95clickerCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
}

}


};gdjs.stage9_95clickerCode.eventsList4 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() > 10);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() > 100);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(11);
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() > 100);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage9_95clickerCode.GDStageScoreTextObjects2);
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageScoreTextObjects2[i].getBehavior("Text").setText("ציון: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()) + "/10" + gdjs.evtTools.string.newLine() + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()) + " לחיצות" + gdjs.evtTools.string.newLine() + "בונוס!");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage9_95clickerCode.GDStageScoreTextObjects2);
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageScoreTextObjects2[i].getBehavior("Text").setText("ציון: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()) + "/10" + gdjs.evtTools.string.newLine() + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()) + " לחיצות");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Stage9EndDelay");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}

{ //Subevents
gdjs.stage9_95clickerCode.eventsList3(runtimeScene);} //End of subevents
}

}

}

};gdjs.stage9_95clickerCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "levelselect", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "STAGE8_INTRO", true);
}
}

}


};gdjs.stage9_95clickerCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage9_95clickerCode.GDStageScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.stage9_95clickerCode.GDStageTimerTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("boom"), gdjs.stage9_95clickerCode.GDboomObjects1);
gdjs.copyArray(runtimeScene.getObjects("oldm"), gdjs.stage9_95clickerCode.GDoldmObjects1);
gdjs.copyArray(runtimeScene.getObjects("trah"), gdjs.stage9_95clickerCode.GDtrahObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(8).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ClickStageTimer");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SplashTimer");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ComicEffectTimer");
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDoldmObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDoldmObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageTimerTextObjects1[i].getBehavior("Text").setText("10");
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageScoreTextObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageScoreTextObjects1[i].getBehavior("Text").setText("לחץ כדי להתחיל");
}
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "STAGE8_INTRO");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("oldm"), gdjs.stage9_95clickerCode.GDoldmObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.stage9_95clickerCode.mapOfGDgdjs_9546stage9_959595clickerCode_9546GDoldmObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("splash"), gdjs.stage9_95clickerCode.GDsplashObjects1);
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDsplashObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDsplashObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDsplashObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDsplashObjects1[i].getBehavior("Scale").setScale(0.2);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDsplashObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDsplashObjects1[i].setX(gdjs.evtTools.input.getCursorX(runtimeScene, "timer", 0) - (gdjs.stage9_95clickerCode.GDsplashObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDsplashObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDsplashObjects1[i].setY(gdjs.evtTools.input.getCursorY(runtimeScene, "timer", 0) - (gdjs.stage9_95clickerCode.GDsplashObjects1[i].getHeight()) / 2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("splash"), gdjs.stage9_95clickerCode.GDsplashObjects1);
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDsplashObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDsplashObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("oldm"), gdjs.stage9_95clickerCode.GDoldmObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.stage9_95clickerCode.mapOfGDgdjs_9546stage9_959595clickerCode_9546GDoldmObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage9_95clickerCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.stage9_95clickerCode.GDStageTimerTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(Math.max(0, 10 - gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "ClickStageTimer")));
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageTimerTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() * 10) / 10));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "ComicEffectTimer") > 0.5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("boom"), gdjs.stage9_95clickerCode.GDboomObjects1);
gdjs.copyArray(runtimeScene.getObjects("trah"), gdjs.stage9_95clickerCode.GDtrahObjects1);
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("boom"), gdjs.stage9_95clickerCode.GDboomObjects1);
gdjs.copyArray(runtimeScene.getObjects("oldm"), gdjs.stage9_95clickerCode.GDoldmObjects1);
gdjs.copyArray(runtimeScene.getObjects("trah"), gdjs.stage9_95clickerCode.GDtrahObjects1);
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDoldmObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDoldmObjects1[i].getBehavior("Animation").setAnimationIndex(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDboomObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDboomObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDtrahObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDtrahObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}

{ //Subevents
gdjs.stage9_95clickerCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(Math.min(10, Math.floor(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() / 10)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(8).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.stage9_95clickerCode.GDStageTimerTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(Math.floor(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() / 10));
}
{for(var i = 0, len = gdjs.stage9_95clickerCode.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.stage9_95clickerCode.GDStageTimerTextObjects1[i].getBehavior("Text").setText("סיום");
}
}

{ //Subevents
gdjs.stage9_95clickerCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Stage9EndDelay") > 3;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage9_95clickerCode.eventsList5(runtimeScene);} //End of subevents
}

}


};

gdjs.stage9_95clickerCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects1.length = 0;
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects2.length = 0;
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects3.length = 0;
gdjs.stage9_95clickerCode.GDoldmObjects1.length = 0;
gdjs.stage9_95clickerCode.GDoldmObjects2.length = 0;
gdjs.stage9_95clickerCode.GDoldmObjects3.length = 0;
gdjs.stage9_95clickerCode.GDtrahObjects1.length = 0;
gdjs.stage9_95clickerCode.GDtrahObjects2.length = 0;
gdjs.stage9_95clickerCode.GDtrahObjects3.length = 0;
gdjs.stage9_95clickerCode.GDboomObjects1.length = 0;
gdjs.stage9_95clickerCode.GDboomObjects2.length = 0;
gdjs.stage9_95clickerCode.GDboomObjects3.length = 0;
gdjs.stage9_95clickerCode.GDsplashObjects1.length = 0;
gdjs.stage9_95clickerCode.GDsplashObjects2.length = 0;
gdjs.stage9_95clickerCode.GDsplashObjects3.length = 0;
gdjs.stage9_95clickerCode.GDbackgroundObjects1.length = 0;
gdjs.stage9_95clickerCode.GDbackgroundObjects2.length = 0;
gdjs.stage9_95clickerCode.GDbackgroundObjects3.length = 0;
gdjs.stage9_95clickerCode.GDoverlayObjects1.length = 0;
gdjs.stage9_95clickerCode.GDoverlayObjects2.length = 0;
gdjs.stage9_95clickerCode.GDoverlayObjects3.length = 0;
gdjs.stage9_95clickerCode.GDwhiteflashObjects1.length = 0;
gdjs.stage9_95clickerCode.GDwhiteflashObjects2.length = 0;
gdjs.stage9_95clickerCode.GDwhiteflashObjects3.length = 0;
gdjs.stage9_95clickerCode.GDmenashObjects1.length = 0;
gdjs.stage9_95clickerCode.GDmenashObjects2.length = 0;
gdjs.stage9_95clickerCode.GDmenashObjects3.length = 0;
gdjs.stage9_95clickerCode.GDstage1backObjects1.length = 0;
gdjs.stage9_95clickerCode.GDstage1backObjects2.length = 0;
gdjs.stage9_95clickerCode.GDstage1backObjects3.length = 0;
gdjs.stage9_95clickerCode.GDDisq1Objects1.length = 0;
gdjs.stage9_95clickerCode.GDDisq1Objects2.length = 0;
gdjs.stage9_95clickerCode.GDDisq1Objects3.length = 0;
gdjs.stage9_95clickerCode.GDDisq2Objects1.length = 0;
gdjs.stage9_95clickerCode.GDDisq2Objects2.length = 0;
gdjs.stage9_95clickerCode.GDDisq2Objects3.length = 0;
gdjs.stage9_95clickerCode.GDDisq3Objects1.length = 0;
gdjs.stage9_95clickerCode.GDDisq3Objects2.length = 0;
gdjs.stage9_95clickerCode.GDDisq3Objects3.length = 0;
gdjs.stage9_95clickerCode.GDD9Objects1.length = 0;
gdjs.stage9_95clickerCode.GDD9Objects2.length = 0;
gdjs.stage9_95clickerCode.GDD9Objects3.length = 0;
gdjs.stage9_95clickerCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage9_95clickerCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage9_95clickerCode.GDStageTimerTextObjects3.length = 0;
gdjs.stage9_95clickerCode.GDbackgdayObjects1.length = 0;
gdjs.stage9_95clickerCode.GDbackgdayObjects2.length = 0;
gdjs.stage9_95clickerCode.GDbackgdayObjects3.length = 0;
gdjs.stage9_95clickerCode.GDscoreclockObjects1.length = 0;
gdjs.stage9_95clickerCode.GDscoreclockObjects2.length = 0;
gdjs.stage9_95clickerCode.GDscoreclockObjects3.length = 0;
gdjs.stage9_95clickerCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage9_95clickerCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage9_95clickerCode.GDStageScoreTextObjects3.length = 0;
gdjs.stage9_95clickerCode.GDhadalObjects1.length = 0;
gdjs.stage9_95clickerCode.GDhadalObjects2.length = 0;
gdjs.stage9_95clickerCode.GDhadalObjects3.length = 0;
gdjs.stage9_95clickerCode.GDstartgameObjects1.length = 0;
gdjs.stage9_95clickerCode.GDstartgameObjects2.length = 0;
gdjs.stage9_95clickerCode.GDstartgameObjects3.length = 0;
gdjs.stage9_95clickerCode.GDmenubuttonObjects1.length = 0;
gdjs.stage9_95clickerCode.GDmenubuttonObjects2.length = 0;
gdjs.stage9_95clickerCode.GDmenubuttonObjects3.length = 0;
gdjs.stage9_95clickerCode.GDback2menuObjects1.length = 0;
gdjs.stage9_95clickerCode.GDback2menuObjects2.length = 0;
gdjs.stage9_95clickerCode.GDback2menuObjects3.length = 0;
gdjs.stage9_95clickerCode.GDmenubannerObjects1.length = 0;
gdjs.stage9_95clickerCode.GDmenubannerObjects2.length = 0;
gdjs.stage9_95clickerCode.GDmenubannerObjects3.length = 0;

gdjs.stage9_95clickerCode.eventsList6(runtimeScene);
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects1.length = 0;
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects2.length = 0;
gdjs.stage9_95clickerCode.GDbackground_9595clickerObjects3.length = 0;
gdjs.stage9_95clickerCode.GDoldmObjects1.length = 0;
gdjs.stage9_95clickerCode.GDoldmObjects2.length = 0;
gdjs.stage9_95clickerCode.GDoldmObjects3.length = 0;
gdjs.stage9_95clickerCode.GDtrahObjects1.length = 0;
gdjs.stage9_95clickerCode.GDtrahObjects2.length = 0;
gdjs.stage9_95clickerCode.GDtrahObjects3.length = 0;
gdjs.stage9_95clickerCode.GDboomObjects1.length = 0;
gdjs.stage9_95clickerCode.GDboomObjects2.length = 0;
gdjs.stage9_95clickerCode.GDboomObjects3.length = 0;
gdjs.stage9_95clickerCode.GDsplashObjects1.length = 0;
gdjs.stage9_95clickerCode.GDsplashObjects2.length = 0;
gdjs.stage9_95clickerCode.GDsplashObjects3.length = 0;
gdjs.stage9_95clickerCode.GDbackgroundObjects1.length = 0;
gdjs.stage9_95clickerCode.GDbackgroundObjects2.length = 0;
gdjs.stage9_95clickerCode.GDbackgroundObjects3.length = 0;
gdjs.stage9_95clickerCode.GDoverlayObjects1.length = 0;
gdjs.stage9_95clickerCode.GDoverlayObjects2.length = 0;
gdjs.stage9_95clickerCode.GDoverlayObjects3.length = 0;
gdjs.stage9_95clickerCode.GDwhiteflashObjects1.length = 0;
gdjs.stage9_95clickerCode.GDwhiteflashObjects2.length = 0;
gdjs.stage9_95clickerCode.GDwhiteflashObjects3.length = 0;
gdjs.stage9_95clickerCode.GDmenashObjects1.length = 0;
gdjs.stage9_95clickerCode.GDmenashObjects2.length = 0;
gdjs.stage9_95clickerCode.GDmenashObjects3.length = 0;
gdjs.stage9_95clickerCode.GDstage1backObjects1.length = 0;
gdjs.stage9_95clickerCode.GDstage1backObjects2.length = 0;
gdjs.stage9_95clickerCode.GDstage1backObjects3.length = 0;
gdjs.stage9_95clickerCode.GDDisq1Objects1.length = 0;
gdjs.stage9_95clickerCode.GDDisq1Objects2.length = 0;
gdjs.stage9_95clickerCode.GDDisq1Objects3.length = 0;
gdjs.stage9_95clickerCode.GDDisq2Objects1.length = 0;
gdjs.stage9_95clickerCode.GDDisq2Objects2.length = 0;
gdjs.stage9_95clickerCode.GDDisq2Objects3.length = 0;
gdjs.stage9_95clickerCode.GDDisq3Objects1.length = 0;
gdjs.stage9_95clickerCode.GDDisq3Objects2.length = 0;
gdjs.stage9_95clickerCode.GDDisq3Objects3.length = 0;
gdjs.stage9_95clickerCode.GDD9Objects1.length = 0;
gdjs.stage9_95clickerCode.GDD9Objects2.length = 0;
gdjs.stage9_95clickerCode.GDD9Objects3.length = 0;
gdjs.stage9_95clickerCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage9_95clickerCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage9_95clickerCode.GDStageTimerTextObjects3.length = 0;
gdjs.stage9_95clickerCode.GDbackgdayObjects1.length = 0;
gdjs.stage9_95clickerCode.GDbackgdayObjects2.length = 0;
gdjs.stage9_95clickerCode.GDbackgdayObjects3.length = 0;
gdjs.stage9_95clickerCode.GDscoreclockObjects1.length = 0;
gdjs.stage9_95clickerCode.GDscoreclockObjects2.length = 0;
gdjs.stage9_95clickerCode.GDscoreclockObjects3.length = 0;
gdjs.stage9_95clickerCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage9_95clickerCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage9_95clickerCode.GDStageScoreTextObjects3.length = 0;
gdjs.stage9_95clickerCode.GDhadalObjects1.length = 0;
gdjs.stage9_95clickerCode.GDhadalObjects2.length = 0;
gdjs.stage9_95clickerCode.GDhadalObjects3.length = 0;
gdjs.stage9_95clickerCode.GDstartgameObjects1.length = 0;
gdjs.stage9_95clickerCode.GDstartgameObjects2.length = 0;
gdjs.stage9_95clickerCode.GDstartgameObjects3.length = 0;
gdjs.stage9_95clickerCode.GDmenubuttonObjects1.length = 0;
gdjs.stage9_95clickerCode.GDmenubuttonObjects2.length = 0;
gdjs.stage9_95clickerCode.GDmenubuttonObjects3.length = 0;
gdjs.stage9_95clickerCode.GDback2menuObjects1.length = 0;
gdjs.stage9_95clickerCode.GDback2menuObjects2.length = 0;
gdjs.stage9_95clickerCode.GDback2menuObjects3.length = 0;
gdjs.stage9_95clickerCode.GDmenubannerObjects1.length = 0;
gdjs.stage9_95clickerCode.GDmenubannerObjects2.length = 0;
gdjs.stage9_95clickerCode.GDmenubannerObjects3.length = 0;


return;

}

gdjs['stage9_95clickerCode'] = gdjs.stage9_95clickerCode;
