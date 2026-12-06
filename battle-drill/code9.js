gdjs.STAGE8Code = {};
gdjs.STAGE8Code.localVariables = [];
gdjs.STAGE8Code.idToCallbackMap = new Map();
gdjs.STAGE8Code.GDs8backObjects1= [];
gdjs.STAGE8Code.GDs8backObjects2= [];
gdjs.STAGE8Code.GDs8backObjects3= [];
gdjs.STAGE8Code.GDs8backObjects4= [];
gdjs.STAGE8Code.GDtamirObjects1= [];
gdjs.STAGE8Code.GDtamirObjects2= [];
gdjs.STAGE8Code.GDtamirObjects3= [];
gdjs.STAGE8Code.GDtamirObjects4= [];
gdjs.STAGE8Code.GDfagerObjects1= [];
gdjs.STAGE8Code.GDfagerObjects2= [];
gdjs.STAGE8Code.GDfagerObjects3= [];
gdjs.STAGE8Code.GDfagerObjects4= [];
gdjs.STAGE8Code.GDbuildleftObjects1= [];
gdjs.STAGE8Code.GDbuildleftObjects2= [];
gdjs.STAGE8Code.GDbuildleftObjects3= [];
gdjs.STAGE8Code.GDbuildleftObjects4= [];
gdjs.STAGE8Code.GDbuildrightObjects1= [];
gdjs.STAGE8Code.GDbuildrightObjects2= [];
gdjs.STAGE8Code.GDbuildrightObjects3= [];
gdjs.STAGE8Code.GDbuildrightObjects4= [];
gdjs.STAGE8Code.GDbackgroundObjects1= [];
gdjs.STAGE8Code.GDbackgroundObjects2= [];
gdjs.STAGE8Code.GDbackgroundObjects3= [];
gdjs.STAGE8Code.GDbackgroundObjects4= [];
gdjs.STAGE8Code.GDoverlayObjects1= [];
gdjs.STAGE8Code.GDoverlayObjects2= [];
gdjs.STAGE8Code.GDoverlayObjects3= [];
gdjs.STAGE8Code.GDoverlayObjects4= [];
gdjs.STAGE8Code.GDwhiteflashObjects1= [];
gdjs.STAGE8Code.GDwhiteflashObjects2= [];
gdjs.STAGE8Code.GDwhiteflashObjects3= [];
gdjs.STAGE8Code.GDwhiteflashObjects4= [];
gdjs.STAGE8Code.GDmenashObjects1= [];
gdjs.STAGE8Code.GDmenashObjects2= [];
gdjs.STAGE8Code.GDmenashObjects3= [];
gdjs.STAGE8Code.GDmenashObjects4= [];
gdjs.STAGE8Code.GDstage1backObjects1= [];
gdjs.STAGE8Code.GDstage1backObjects2= [];
gdjs.STAGE8Code.GDstage1backObjects3= [];
gdjs.STAGE8Code.GDstage1backObjects4= [];
gdjs.STAGE8Code.GDDisq1Objects1= [];
gdjs.STAGE8Code.GDDisq1Objects2= [];
gdjs.STAGE8Code.GDDisq1Objects3= [];
gdjs.STAGE8Code.GDDisq1Objects4= [];
gdjs.STAGE8Code.GDDisq2Objects1= [];
gdjs.STAGE8Code.GDDisq2Objects2= [];
gdjs.STAGE8Code.GDDisq2Objects3= [];
gdjs.STAGE8Code.GDDisq2Objects4= [];
gdjs.STAGE8Code.GDDisq3Objects1= [];
gdjs.STAGE8Code.GDDisq3Objects2= [];
gdjs.STAGE8Code.GDDisq3Objects3= [];
gdjs.STAGE8Code.GDDisq3Objects4= [];
gdjs.STAGE8Code.GDD9Objects1= [];
gdjs.STAGE8Code.GDD9Objects2= [];
gdjs.STAGE8Code.GDD9Objects3= [];
gdjs.STAGE8Code.GDD9Objects4= [];
gdjs.STAGE8Code.GDStageTimerTextObjects1= [];
gdjs.STAGE8Code.GDStageTimerTextObjects2= [];
gdjs.STAGE8Code.GDStageTimerTextObjects3= [];
gdjs.STAGE8Code.GDStageTimerTextObjects4= [];
gdjs.STAGE8Code.GDbackgdayObjects1= [];
gdjs.STAGE8Code.GDbackgdayObjects2= [];
gdjs.STAGE8Code.GDbackgdayObjects3= [];
gdjs.STAGE8Code.GDbackgdayObjects4= [];
gdjs.STAGE8Code.GDscoreclockObjects1= [];
gdjs.STAGE8Code.GDscoreclockObjects2= [];
gdjs.STAGE8Code.GDscoreclockObjects3= [];
gdjs.STAGE8Code.GDscoreclockObjects4= [];
gdjs.STAGE8Code.GDStageScoreTextObjects1= [];
gdjs.STAGE8Code.GDStageScoreTextObjects2= [];
gdjs.STAGE8Code.GDStageScoreTextObjects3= [];
gdjs.STAGE8Code.GDStageScoreTextObjects4= [];
gdjs.STAGE8Code.GDhadalObjects1= [];
gdjs.STAGE8Code.GDhadalObjects2= [];
gdjs.STAGE8Code.GDhadalObjects3= [];
gdjs.STAGE8Code.GDhadalObjects4= [];
gdjs.STAGE8Code.GDstartgameObjects1= [];
gdjs.STAGE8Code.GDstartgameObjects2= [];
gdjs.STAGE8Code.GDstartgameObjects3= [];
gdjs.STAGE8Code.GDstartgameObjects4= [];
gdjs.STAGE8Code.GDmenubuttonObjects1= [];
gdjs.STAGE8Code.GDmenubuttonObjects2= [];
gdjs.STAGE8Code.GDmenubuttonObjects3= [];
gdjs.STAGE8Code.GDmenubuttonObjects4= [];
gdjs.STAGE8Code.GDback2menuObjects1= [];
gdjs.STAGE8Code.GDback2menuObjects2= [];
gdjs.STAGE8Code.GDback2menuObjects3= [];
gdjs.STAGE8Code.GDback2menuObjects4= [];
gdjs.STAGE8Code.GDmenubannerObjects1= [];
gdjs.STAGE8Code.GDmenubannerObjects2= [];
gdjs.STAGE8Code.GDmenubannerObjects3= [];
gdjs.STAGE8Code.GDmenubannerObjects4= [];


gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDfagerObjects1Objects = Hashtable.newFrom({"fager": gdjs.STAGE8Code.GDfagerObjects1});
gdjs.STAGE8Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FagerSpawnTimer") > runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber();
if (isConditionTrue_0) {
gdjs.STAGE8Code.GDfagerObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDfagerObjects1Objects, gdjs.randomInRange(50, gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) - 50), -100, "fager");
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].rotateTowardAngle(180, 0, runtimeScene);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Scale").setScale(0.4);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].returnVariable(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(2)).setNumber(gdjs.randomInRange(80, gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) - 80));
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].returnVariable(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene) - 180);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Tween").addObjectPositionTween2("Fall", gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(2).getAsNumber(), gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.5, false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(10).add(1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FagerSpawnTimer");
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "stage7_intro");
}
}

}


};gdjs.STAGE8Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber());
}
}

}


};gdjs.STAGE8Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "SpawnDifficultyTimer") > 3;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(11).sub(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber());
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SpawnDifficultyTimer");
}

{ //Subevents
gdjs.STAGE8Code.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.STAGE8Code.asyncCallback28589516 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.STAGE8Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("tamir"), gdjs.STAGE8Code.GDtamirObjects2);

{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects2.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects2[i].getBehavior("Tween").addObjectOpacityTween2("EXPLD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, true);
}
}
gdjs.STAGE8Code.localVariables.length = 0;
}
gdjs.STAGE8Code.idToCallbackMap.set(28589516, gdjs.STAGE8Code.asyncCallback28589516);
gdjs.STAGE8Code.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.STAGE8Code.localVariables);
for (const obj of gdjs.STAGE8Code.GDtamirObjects1) asyncObjectsList.addObject("tamir", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.STAGE8Code.asyncCallback28589516(runtimeScene, asyncObjectsList)), 28589516, asyncObjectsList);
}
}

}


};gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDtamirObjects2Objects = Hashtable.newFrom({"tamir": gdjs.STAGE8Code.GDtamirObjects2});
gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDtamirObjects1Objects = Hashtable.newFrom({"tamir": gdjs.STAGE8Code.GDtamirObjects1});
gdjs.STAGE8Code.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) < gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2;
if (isConditionTrue_0) {
gdjs.STAGE8Code.GDtamirObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDtamirObjects2Objects, 0, gdjs.evtTools.window.getGameResolutionHeight(runtimeScene) - 80, "tamir");
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects2.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects2[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.STAGE8Code.GDtamirObjects2[i].getPointX("")), (gdjs.STAGE8Code.GDtamirObjects2[i].getPointY("")), runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber()) + 90);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects2.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects2[i].getBehavior("Tween").addObjectPositionTween2("TamirMove", runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() - (gdjs.STAGE8Code.GDtamirObjects2[i].getWidth()) / 2, runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() - (gdjs.STAGE8Code.GDtamirObjects2[i].getHeight()) / 2, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), gdjs.evtTools.common.distanceBetweenPositions((gdjs.STAGE8Code.GDtamirObjects2[i].getPointX("")), (gdjs.STAGE8Code.GDtamirObjects2[i].getPointY("")), runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber()) / runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber(), false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "TamirCooldownTimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) >= gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2;
if (isConditionTrue_0) {
gdjs.STAGE8Code.GDtamirObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDtamirObjects1Objects, gdjs.evtTools.window.getGameResolutionWidth(runtimeScene), gdjs.evtTools.window.getGameResolutionHeight(runtimeScene) - 80, "tamir");
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.STAGE8Code.GDtamirObjects1[i].getPointX("")), (gdjs.STAGE8Code.GDtamirObjects1[i].getPointY("")), runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber()) + 90);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Tween").addObjectPositionTween2("TamirMove", runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() - (gdjs.STAGE8Code.GDtamirObjects1[i].getWidth()) / 2, runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() - (gdjs.STAGE8Code.GDtamirObjects1[i].getHeight()) / 2, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), gdjs.evtTools.common.distanceBetweenPositions((gdjs.STAGE8Code.GDtamirObjects1[i].getPointX("")), (gdjs.STAGE8Code.GDtamirObjects1[i].getPointY("")), runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber()) / runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber(), false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "TamirCooldownTimer");
}
}

}


};gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDtamirObjects1Objects = Hashtable.newFrom({"tamir": gdjs.STAGE8Code.GDtamirObjects1});
gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDfagerObjects1Objects = Hashtable.newFrom({"fager": gdjs.STAGE8Code.GDfagerObjects1});
gdjs.STAGE8Code.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.STAGE8Code.GDStageScoreTextObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{for(var i = 0, len = gdjs.STAGE8Code.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.STAGE8Code.GDStageScoreTextObjects2[i].getBehavior("Text").setText("0/10");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.STAGE8Code.GDStageScoreTextObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(Math.min(10, Math.round(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * 10 / runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber())));
}
{for(var i = 0, len = gdjs.STAGE8Code.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.STAGE8Code.GDStageScoreTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) + "/10");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber());
}
}

}


};gdjs.STAGE8Code.eventsList6 = function(runtimeScene, asyncObjectsList) {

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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage7_intro", true);
}
}

}


};gdjs.STAGE8Code.asyncCallback28612540 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.STAGE8Code.localVariables);

{ //Subevents
gdjs.STAGE8Code.eventsList6(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.STAGE8Code.localVariables.length = 0;
}
gdjs.STAGE8Code.idToCallbackMap.set(28612540, gdjs.STAGE8Code.asyncCallback28612540);
gdjs.STAGE8Code.eventsList7 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.STAGE8Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.STAGE8Code.asyncCallback28612540(runtimeScene, asyncObjectsList)), 28612540, asyncObjectsList);
}
}

}


};gdjs.STAGE8Code.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.STAGE8Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.STAGE8Code.GDStageTimerTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("hadal"), gdjs.STAGE8Code.GDhadalObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(0.35);
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(0.12);
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setBoolean(true);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FagerSpawnTimer");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SpawnDifficultyTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0.45);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(3000);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "TamirCooldownTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(60);
}
{for(var i = 0, len = gdjs.STAGE8Code.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDStageTimerTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "StageCountdown");
}
{for(var i = 0, len = gdjs.STAGE8Code.GDhadalObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDhadalObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.STAGE8Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tamir"), gdjs.STAGE8Code.GDtamirObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDtamirObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Tween").hasFinished("TamirMove") ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDtamirObjects1[k] = gdjs.STAGE8Code.GDtamirObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDtamirObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.STAGE8Code.GDtamirObjects1 */
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}

{ //Subevents
gdjs.STAGE8Code.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "TamirCooldownTimer") > runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber();
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.hasTouchEnded(runtimeScene, 0);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}

{ //Subevents
gdjs.STAGE8Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tamir"), gdjs.STAGE8Code.GDtamirObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDtamirObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDtamirObjects1[i].getVariableBoolean(gdjs.STAGE8Code.GDtamirObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDtamirObjects1[k] = gdjs.STAGE8Code.GDtamirObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDtamirObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDtamirObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDtamirObjects1[i].getTimerElapsedTimeInSecondsOrNaN("ExplosionTimer") > 0.5 ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDtamirObjects1[k] = gdjs.STAGE8Code.GDtamirObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDtamirObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.STAGE8Code.GDtamirObjects1 */
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Tween").addObjectOpacityTween2("kill", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("fager"), gdjs.STAGE8Code.GDfagerObjects1);
gdjs.copyArray(runtimeScene.getObjects("tamir"), gdjs.STAGE8Code.GDtamirObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDtamirObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Animation").getAnimationIndex() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDtamirObjects1[k] = gdjs.STAGE8Code.GDtamirObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDtamirObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDtamirObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDtamirObjects1[i].getVariableBoolean(gdjs.STAGE8Code.GDtamirObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDtamirObjects1[k] = gdjs.STAGE8Code.GDtamirObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDtamirObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Animation").getAnimationIndex() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getVariableBoolean(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDtamirObjects1Objects, gdjs.STAGE8Code.mapOfGDgdjs_9546STAGE8Code_9546GDfagerObjects1Objects, false, runtimeScene, false);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.STAGE8Code.GDfagerObjects1 */
/* Reuse gdjs.STAGE8Code.GDtamirObjects1 */
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].returnVariable(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Scale").setScale(0.7);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Tween").addObjectOpacityTween2("kill", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, true);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].resetTimer("ImpactTimer");
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Tween").removeTween("TamirMove");
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].returnVariable(gdjs.STAGE8Code.GDtamirObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDtamirObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDtamirObjects1[i].resetTimer("ExplosionTimer");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("fager"), gdjs.STAGE8Code.GDfagerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getVariableBoolean(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getTimerElapsedTimeInSecondsOrNaN("ImpactTimer") > 0.5 ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.STAGE8Code.GDfagerObjects1 */
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Tween").addObjectOpacityTween2("kill", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("fager"), gdjs.STAGE8Code.GDfagerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Tween").hasFinished("Fall") ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Animation").getAnimationIndex() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8Code.GDfagerObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8Code.GDfagerObjects1[i].getVariableBoolean(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8Code.GDfagerObjects1[k] = gdjs.STAGE8Code.GDfagerObjects1[i];
        ++k;
    }
}
gdjs.STAGE8Code.GDfagerObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.STAGE8Code.GDfagerObjects1 */
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].returnVariable(gdjs.STAGE8Code.GDfagerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Scale").setScale(0.7);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].getBehavior("Tween").addObjectOpacityTween2("kill", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, true);
}
}
{for(var i = 0, len = gdjs.STAGE8Code.GDfagerObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDfagerObjects1[i].resetTimer("ImpactTimer");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.STAGE8Code.GDStageTimerTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setBoolean(false);
}
{for(var i = 0, len = gdjs.STAGE8Code.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDStageTimerTextObjects1[i].getBehavior("Text").setText("0");
}
}

{ //Subevents
gdjs.STAGE8Code.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "StageCountdown") > 1;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.STAGE8Code.GDStageTimerTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}
{for(var i = 0, len = gdjs.STAGE8Code.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDStageTimerTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "StageCountdown");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hadal"), gdjs.STAGE8Code.GDhadalObjects1);
{for(var i = 0, len = gdjs.STAGE8Code.GDhadalObjects1.length ;i < len;++i) {
    gdjs.STAGE8Code.GDhadalObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.STAGE8Code.eventsList7(runtimeScene);} //End of subevents
}

}


};

gdjs.STAGE8Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.STAGE8Code.GDs8backObjects1.length = 0;
gdjs.STAGE8Code.GDs8backObjects2.length = 0;
gdjs.STAGE8Code.GDs8backObjects3.length = 0;
gdjs.STAGE8Code.GDs8backObjects4.length = 0;
gdjs.STAGE8Code.GDtamirObjects1.length = 0;
gdjs.STAGE8Code.GDtamirObjects2.length = 0;
gdjs.STAGE8Code.GDtamirObjects3.length = 0;
gdjs.STAGE8Code.GDtamirObjects4.length = 0;
gdjs.STAGE8Code.GDfagerObjects1.length = 0;
gdjs.STAGE8Code.GDfagerObjects2.length = 0;
gdjs.STAGE8Code.GDfagerObjects3.length = 0;
gdjs.STAGE8Code.GDfagerObjects4.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects1.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects2.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects3.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects4.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects1.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects2.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects3.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects4.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects1.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects2.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects3.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects4.length = 0;
gdjs.STAGE8Code.GDoverlayObjects1.length = 0;
gdjs.STAGE8Code.GDoverlayObjects2.length = 0;
gdjs.STAGE8Code.GDoverlayObjects3.length = 0;
gdjs.STAGE8Code.GDoverlayObjects4.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects1.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects2.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects3.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects4.length = 0;
gdjs.STAGE8Code.GDmenashObjects1.length = 0;
gdjs.STAGE8Code.GDmenashObjects2.length = 0;
gdjs.STAGE8Code.GDmenashObjects3.length = 0;
gdjs.STAGE8Code.GDmenashObjects4.length = 0;
gdjs.STAGE8Code.GDstage1backObjects1.length = 0;
gdjs.STAGE8Code.GDstage1backObjects2.length = 0;
gdjs.STAGE8Code.GDstage1backObjects3.length = 0;
gdjs.STAGE8Code.GDstage1backObjects4.length = 0;
gdjs.STAGE8Code.GDDisq1Objects1.length = 0;
gdjs.STAGE8Code.GDDisq1Objects2.length = 0;
gdjs.STAGE8Code.GDDisq1Objects3.length = 0;
gdjs.STAGE8Code.GDDisq1Objects4.length = 0;
gdjs.STAGE8Code.GDDisq2Objects1.length = 0;
gdjs.STAGE8Code.GDDisq2Objects2.length = 0;
gdjs.STAGE8Code.GDDisq2Objects3.length = 0;
gdjs.STAGE8Code.GDDisq2Objects4.length = 0;
gdjs.STAGE8Code.GDDisq3Objects1.length = 0;
gdjs.STAGE8Code.GDDisq3Objects2.length = 0;
gdjs.STAGE8Code.GDDisq3Objects3.length = 0;
gdjs.STAGE8Code.GDDisq3Objects4.length = 0;
gdjs.STAGE8Code.GDD9Objects1.length = 0;
gdjs.STAGE8Code.GDD9Objects2.length = 0;
gdjs.STAGE8Code.GDD9Objects3.length = 0;
gdjs.STAGE8Code.GDD9Objects4.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects1.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects2.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects3.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects4.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects1.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects2.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects3.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects4.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects1.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects2.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects3.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects4.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects1.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects2.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects3.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects4.length = 0;
gdjs.STAGE8Code.GDhadalObjects1.length = 0;
gdjs.STAGE8Code.GDhadalObjects2.length = 0;
gdjs.STAGE8Code.GDhadalObjects3.length = 0;
gdjs.STAGE8Code.GDhadalObjects4.length = 0;
gdjs.STAGE8Code.GDstartgameObjects1.length = 0;
gdjs.STAGE8Code.GDstartgameObjects2.length = 0;
gdjs.STAGE8Code.GDstartgameObjects3.length = 0;
gdjs.STAGE8Code.GDstartgameObjects4.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects1.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects2.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects3.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects4.length = 0;
gdjs.STAGE8Code.GDback2menuObjects1.length = 0;
gdjs.STAGE8Code.GDback2menuObjects2.length = 0;
gdjs.STAGE8Code.GDback2menuObjects3.length = 0;
gdjs.STAGE8Code.GDback2menuObjects4.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects1.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects2.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects3.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects4.length = 0;

gdjs.STAGE8Code.eventsList8(runtimeScene);
gdjs.STAGE8Code.GDs8backObjects1.length = 0;
gdjs.STAGE8Code.GDs8backObjects2.length = 0;
gdjs.STAGE8Code.GDs8backObjects3.length = 0;
gdjs.STAGE8Code.GDs8backObjects4.length = 0;
gdjs.STAGE8Code.GDtamirObjects1.length = 0;
gdjs.STAGE8Code.GDtamirObjects2.length = 0;
gdjs.STAGE8Code.GDtamirObjects3.length = 0;
gdjs.STAGE8Code.GDtamirObjects4.length = 0;
gdjs.STAGE8Code.GDfagerObjects1.length = 0;
gdjs.STAGE8Code.GDfagerObjects2.length = 0;
gdjs.STAGE8Code.GDfagerObjects3.length = 0;
gdjs.STAGE8Code.GDfagerObjects4.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects1.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects2.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects3.length = 0;
gdjs.STAGE8Code.GDbuildleftObjects4.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects1.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects2.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects3.length = 0;
gdjs.STAGE8Code.GDbuildrightObjects4.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects1.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects2.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects3.length = 0;
gdjs.STAGE8Code.GDbackgroundObjects4.length = 0;
gdjs.STAGE8Code.GDoverlayObjects1.length = 0;
gdjs.STAGE8Code.GDoverlayObjects2.length = 0;
gdjs.STAGE8Code.GDoverlayObjects3.length = 0;
gdjs.STAGE8Code.GDoverlayObjects4.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects1.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects2.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects3.length = 0;
gdjs.STAGE8Code.GDwhiteflashObjects4.length = 0;
gdjs.STAGE8Code.GDmenashObjects1.length = 0;
gdjs.STAGE8Code.GDmenashObjects2.length = 0;
gdjs.STAGE8Code.GDmenashObjects3.length = 0;
gdjs.STAGE8Code.GDmenashObjects4.length = 0;
gdjs.STAGE8Code.GDstage1backObjects1.length = 0;
gdjs.STAGE8Code.GDstage1backObjects2.length = 0;
gdjs.STAGE8Code.GDstage1backObjects3.length = 0;
gdjs.STAGE8Code.GDstage1backObjects4.length = 0;
gdjs.STAGE8Code.GDDisq1Objects1.length = 0;
gdjs.STAGE8Code.GDDisq1Objects2.length = 0;
gdjs.STAGE8Code.GDDisq1Objects3.length = 0;
gdjs.STAGE8Code.GDDisq1Objects4.length = 0;
gdjs.STAGE8Code.GDDisq2Objects1.length = 0;
gdjs.STAGE8Code.GDDisq2Objects2.length = 0;
gdjs.STAGE8Code.GDDisq2Objects3.length = 0;
gdjs.STAGE8Code.GDDisq2Objects4.length = 0;
gdjs.STAGE8Code.GDDisq3Objects1.length = 0;
gdjs.STAGE8Code.GDDisq3Objects2.length = 0;
gdjs.STAGE8Code.GDDisq3Objects3.length = 0;
gdjs.STAGE8Code.GDDisq3Objects4.length = 0;
gdjs.STAGE8Code.GDD9Objects1.length = 0;
gdjs.STAGE8Code.GDD9Objects2.length = 0;
gdjs.STAGE8Code.GDD9Objects3.length = 0;
gdjs.STAGE8Code.GDD9Objects4.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects1.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects2.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects3.length = 0;
gdjs.STAGE8Code.GDStageTimerTextObjects4.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects1.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects2.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects3.length = 0;
gdjs.STAGE8Code.GDbackgdayObjects4.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects1.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects2.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects3.length = 0;
gdjs.STAGE8Code.GDscoreclockObjects4.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects1.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects2.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects3.length = 0;
gdjs.STAGE8Code.GDStageScoreTextObjects4.length = 0;
gdjs.STAGE8Code.GDhadalObjects1.length = 0;
gdjs.STAGE8Code.GDhadalObjects2.length = 0;
gdjs.STAGE8Code.GDhadalObjects3.length = 0;
gdjs.STAGE8Code.GDhadalObjects4.length = 0;
gdjs.STAGE8Code.GDstartgameObjects1.length = 0;
gdjs.STAGE8Code.GDstartgameObjects2.length = 0;
gdjs.STAGE8Code.GDstartgameObjects3.length = 0;
gdjs.STAGE8Code.GDstartgameObjects4.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects1.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects2.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects3.length = 0;
gdjs.STAGE8Code.GDmenubuttonObjects4.length = 0;
gdjs.STAGE8Code.GDback2menuObjects1.length = 0;
gdjs.STAGE8Code.GDback2menuObjects2.length = 0;
gdjs.STAGE8Code.GDback2menuObjects3.length = 0;
gdjs.STAGE8Code.GDback2menuObjects4.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects1.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects2.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects3.length = 0;
gdjs.STAGE8Code.GDmenubannerObjects4.length = 0;


return;

}

gdjs['STAGE8Code'] = gdjs.STAGE8Code;
