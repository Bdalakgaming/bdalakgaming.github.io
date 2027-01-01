gdjs.stage2Code = {};
gdjs.stage2Code.localVariables = [];
gdjs.stage2Code.idToCallbackMap = new Map();
gdjs.stage2Code.GDstage2_9595backObjects1= [];
gdjs.stage2Code.GDstage2_9595backObjects2= [];
gdjs.stage2Code.GDstage2_9595backObjects3= [];
gdjs.stage2Code.GDstage2_9595backObjects4= [];
gdjs.stage2Code.GDoldObjects1= [];
gdjs.stage2Code.GDoldObjects2= [];
gdjs.stage2Code.GDoldObjects3= [];
gdjs.stage2Code.GDoldObjects4= [];
gdjs.stage2Code.GDFalseStartWarningObjects1= [];
gdjs.stage2Code.GDFalseStartWarningObjects2= [];
gdjs.stage2Code.GDFalseStartWarningObjects3= [];
gdjs.stage2Code.GDFalseStartWarningObjects4= [];
gdjs.stage2Code.GDbackgroundObjects1= [];
gdjs.stage2Code.GDbackgroundObjects2= [];
gdjs.stage2Code.GDbackgroundObjects3= [];
gdjs.stage2Code.GDbackgroundObjects4= [];
gdjs.stage2Code.GDoverlayObjects1= [];
gdjs.stage2Code.GDoverlayObjects2= [];
gdjs.stage2Code.GDoverlayObjects3= [];
gdjs.stage2Code.GDoverlayObjects4= [];
gdjs.stage2Code.GDwhiteflashObjects1= [];
gdjs.stage2Code.GDwhiteflashObjects2= [];
gdjs.stage2Code.GDwhiteflashObjects3= [];
gdjs.stage2Code.GDwhiteflashObjects4= [];
gdjs.stage2Code.GDmenashObjects1= [];
gdjs.stage2Code.GDmenashObjects2= [];
gdjs.stage2Code.GDmenashObjects3= [];
gdjs.stage2Code.GDmenashObjects4= [];
gdjs.stage2Code.GDstage1backObjects1= [];
gdjs.stage2Code.GDstage1backObjects2= [];
gdjs.stage2Code.GDstage1backObjects3= [];
gdjs.stage2Code.GDstage1backObjects4= [];
gdjs.stage2Code.GDDisq1Objects1= [];
gdjs.stage2Code.GDDisq1Objects2= [];
gdjs.stage2Code.GDDisq1Objects3= [];
gdjs.stage2Code.GDDisq1Objects4= [];
gdjs.stage2Code.GDDisq2Objects1= [];
gdjs.stage2Code.GDDisq2Objects2= [];
gdjs.stage2Code.GDDisq2Objects3= [];
gdjs.stage2Code.GDDisq2Objects4= [];
gdjs.stage2Code.GDDisq3Objects1= [];
gdjs.stage2Code.GDDisq3Objects2= [];
gdjs.stage2Code.GDDisq3Objects3= [];
gdjs.stage2Code.GDDisq3Objects4= [];
gdjs.stage2Code.GDD9Objects1= [];
gdjs.stage2Code.GDD9Objects2= [];
gdjs.stage2Code.GDD9Objects3= [];
gdjs.stage2Code.GDD9Objects4= [];
gdjs.stage2Code.GDStageTimerTextObjects1= [];
gdjs.stage2Code.GDStageTimerTextObjects2= [];
gdjs.stage2Code.GDStageTimerTextObjects3= [];
gdjs.stage2Code.GDStageTimerTextObjects4= [];
gdjs.stage2Code.GDbackgdayObjects1= [];
gdjs.stage2Code.GDbackgdayObjects2= [];
gdjs.stage2Code.GDbackgdayObjects3= [];
gdjs.stage2Code.GDbackgdayObjects4= [];
gdjs.stage2Code.GDscoreclockObjects1= [];
gdjs.stage2Code.GDscoreclockObjects2= [];
gdjs.stage2Code.GDscoreclockObjects3= [];
gdjs.stage2Code.GDscoreclockObjects4= [];
gdjs.stage2Code.GDStageScoreTextObjects1= [];
gdjs.stage2Code.GDStageScoreTextObjects2= [];
gdjs.stage2Code.GDStageScoreTextObjects3= [];
gdjs.stage2Code.GDStageScoreTextObjects4= [];
gdjs.stage2Code.GDhadalObjects1= [];
gdjs.stage2Code.GDhadalObjects2= [];
gdjs.stage2Code.GDhadalObjects3= [];
gdjs.stage2Code.GDhadalObjects4= [];
gdjs.stage2Code.GDstartgameObjects1= [];
gdjs.stage2Code.GDstartgameObjects2= [];
gdjs.stage2Code.GDstartgameObjects3= [];
gdjs.stage2Code.GDstartgameObjects4= [];
gdjs.stage2Code.GDmenubuttonObjects1= [];
gdjs.stage2Code.GDmenubuttonObjects2= [];
gdjs.stage2Code.GDmenubuttonObjects3= [];
gdjs.stage2Code.GDmenubuttonObjects4= [];
gdjs.stage2Code.GDback2menuObjects1= [];
gdjs.stage2Code.GDback2menuObjects2= [];
gdjs.stage2Code.GDback2menuObjects3= [];
gdjs.stage2Code.GDback2menuObjects4= [];
gdjs.stage2Code.GDmenubannerObjects1= [];
gdjs.stage2Code.GDmenubannerObjects2= [];
gdjs.stage2Code.GDmenubannerObjects3= [];
gdjs.stage2Code.GDmenubannerObjects4= [];


gdjs.stage2Code.mapOfGDgdjs_9546stage2Code_9546GDD9Objects1Objects = Hashtable.newFrom({"D9": gdjs.stage2Code.GDD9Objects1});
gdjs.stage2Code.mapOfGDgdjs_9546stage2Code_9546GDoldObjects1Objects = Hashtable.newFrom({"old": gdjs.stage2Code.GDoldObjects1});
gdjs.stage2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() < 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() > 10);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(10).setNumber(runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber());
}
}

}


};gdjs.stage2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(10)));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9"), gdjs.stage2Code.GDD9Objects2);
gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(7).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Waiting");
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(false);
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects2.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects2[i].clearForces();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "StartDelay");
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects2.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects2[i].setX(1150);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects2.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects2[i].setX(-1400);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects2.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects2[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(10)));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(8)) / 3);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Result");
}
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber((1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15))) * 10);
}
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)));
}
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(Math.round(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) * 10) / 10);
}

{ //Subevents
gdjs.stage2Code.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.stage2Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() < 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() > 10);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(10).setNumber(runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber());
}
}

}


};gdjs.stage2Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9"), gdjs.stage2Code.GDD9Objects2);
gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(7).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Waiting");
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(false);
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects2.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects2[i].clearForces();
}
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects2.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects2[i].clearForces();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "StartDelay");
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects2.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects2[i].setX(1150);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects2.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects2[i].setX(-1400);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects2.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects2[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() / 3);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Result");
}
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber((1 - runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) * 10);
}
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(Math.round(runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() * 10) / 10);
}

{ //Subevents
gdjs.stage2Code.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.stage2Code.eventsList4 = function(runtimeScene, asyncObjectsList) {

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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage3_intro", true);
}
}

}


};gdjs.stage2Code.asyncCallback28887044 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.stage2Code.localVariables);

{ //Subevents
gdjs.stage2Code.eventsList4(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.stage2Code.localVariables.length = 0;
}
gdjs.stage2Code.idToCallbackMap.set(28887044, gdjs.stage2Code.asyncCallback28887044);
gdjs.stage2Code.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.stage2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.stage2Code.asyncCallback28887044(runtimeScene, asyncObjectsList)), 28887044, asyncObjectsList);
}
}

}


};gdjs.stage2Code.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9"), gdjs.stage2Code.GDD9Objects1);
gdjs.copyArray(runtimeScene.getObjects("FalseStartWarning"), gdjs.stage2Code.GDFalseStartWarningObjects1);
gdjs.copyArray(runtimeScene.getObjects("hadal"), gdjs.stage2Code.GDhadalObjects1);
gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Waiting");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(-1000);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(1300);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(999);
}
{for(var i = 0, len = gdjs.stage2Code.GDhadalObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDhadalObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.stage2Code.GDFalseStartWarningObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDFalseStartWarningObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "StartDelay");
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects1.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].setX(1150);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects1.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects1[i].setX(-1400);
}
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "stage3_intro");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Waiting");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "StartDelay") > 3;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("EnemyApproaching");
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].addForce(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)), 0, 1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Waiting");
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "EnemyApproaching");
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28853124);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9"), gdjs.stage2Code.GDD9Objects1);
gdjs.copyArray(runtimeScene.getObjects("FalseStartWarning"), gdjs.stage2Code.GDFalseStartWarningObjects1);
gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setBoolean(true);
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].clearForces();
}
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects1.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects1[i].clearForces();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("FalseStart");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FalseStartDelay");
}
{for(var i = 0, len = gdjs.stage2Code.GDFalseStartWarningObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDFalseStartWarningObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "EnemyApproaching");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage2Code.GDoldObjects1.length;i<l;++i) {
    if ( gdjs.stage2Code.GDoldObjects1[i].getX() < gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) ) {
        isConditionTrue_0 = true;
        gdjs.stage2Code.GDoldObjects1[k] = gdjs.stage2Code.GDoldObjects1[i];
        ++k;
    }
}
gdjs.stage2Code.GDoldObjects1.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("EnemyRunning");
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(true);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ReactionTimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(5).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.stage2Code.GDStageTimerTextObjects1);
{for(var i = 0, len = gdjs.stage2Code.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDStageTimerTextObjects1[i].getBehavior("Text").setText("זמן: " + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "ReactionTimer") * 100) / 100));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "EnemyRunning");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28858156);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9"), gdjs.stage2Code.GDD9Objects1);
gdjs.copyArray(runtimeScene.getObjects("StageTimerText"), gdjs.stage2Code.GDStageTimerTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "ReactionTimer"));
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("TankRunning");
}
{for(var i = 0, len = gdjs.stage2Code.GDD9Objects1.length ;i < len;++i) {
    gdjs.stage2Code.GDD9Objects1[i].addForce(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)), 0, 1);
}
}
{for(var i = 0, len = gdjs.stage2Code.GDStageTimerTextObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDStageTimerTextObjects1[i].getBehavior("Text").setText("זמן: " + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) * 100) / 100));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("D9"), gdjs.stage2Code.GDD9Objects1);
gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "TankRunning");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.stage2Code.mapOfGDgdjs_9546stage2Code_9546GDD9Objects1Objects, gdjs.stage2Code.mapOfGDgdjs_9546stage2Code_9546GDoldObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28860268);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage2Code.GDoldObjects1 */
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].clearForces();
}
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("EnemyDeath");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DeathDelay");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "EnemyDeath");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "DeathDelay") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28862300);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}

{ //Subevents
gdjs.stage2Code.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "FalseStart");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FalseStartDelay") > 1.5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28873500);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FalseStartWarning"), gdjs.stage2Code.GDFalseStartWarningObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(8).add(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
{for(var i = 0, len = gdjs.stage2Code.GDFalseStartWarningObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDFalseStartWarningObjects1[i].hide();
}
}

{ //Subevents
gdjs.stage2Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("old"), gdjs.stage2Code.GDoldObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "EnemyRunning");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage2Code.GDoldObjects1.length;i<l;++i) {
    if ( gdjs.stage2Code.GDoldObjects1[i].getX() < -600 ) {
        isConditionTrue_0 = true;
        gdjs.stage2Code.GDoldObjects1[k] = gdjs.stage2Code.GDoldObjects1[i];
        ++k;
    }
}
gdjs.stage2Code.GDoldObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28884748);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage2Code.GDoldObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("EnemyDeath");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DeathDelay");
}
{for(var i = 0, len = gdjs.stage2Code.GDoldObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDoldObjects1[i].clearForces();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Result");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28886236);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage2Code.GDStageScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("hadal"), gdjs.stage2Code.GDhadalObjects1);
{for(var i = 0, len = gdjs.stage2Code.GDStageScoreTextObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDStageScoreTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber()) + "/10");
}
}
{for(var i = 0, len = gdjs.stage2Code.GDhadalObjects1.length ;i < len;++i) {
    gdjs.stage2Code.GDhadalObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.stage2Code.eventsList5(runtimeScene);} //End of subevents
}

}


};

gdjs.stage2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.stage2Code.GDstage2_9595backObjects1.length = 0;
gdjs.stage2Code.GDstage2_9595backObjects2.length = 0;
gdjs.stage2Code.GDstage2_9595backObjects3.length = 0;
gdjs.stage2Code.GDstage2_9595backObjects4.length = 0;
gdjs.stage2Code.GDoldObjects1.length = 0;
gdjs.stage2Code.GDoldObjects2.length = 0;
gdjs.stage2Code.GDoldObjects3.length = 0;
gdjs.stage2Code.GDoldObjects4.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects1.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects2.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects3.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects4.length = 0;
gdjs.stage2Code.GDbackgroundObjects1.length = 0;
gdjs.stage2Code.GDbackgroundObjects2.length = 0;
gdjs.stage2Code.GDbackgroundObjects3.length = 0;
gdjs.stage2Code.GDbackgroundObjects4.length = 0;
gdjs.stage2Code.GDoverlayObjects1.length = 0;
gdjs.stage2Code.GDoverlayObjects2.length = 0;
gdjs.stage2Code.GDoverlayObjects3.length = 0;
gdjs.stage2Code.GDoverlayObjects4.length = 0;
gdjs.stage2Code.GDwhiteflashObjects1.length = 0;
gdjs.stage2Code.GDwhiteflashObjects2.length = 0;
gdjs.stage2Code.GDwhiteflashObjects3.length = 0;
gdjs.stage2Code.GDwhiteflashObjects4.length = 0;
gdjs.stage2Code.GDmenashObjects1.length = 0;
gdjs.stage2Code.GDmenashObjects2.length = 0;
gdjs.stage2Code.GDmenashObjects3.length = 0;
gdjs.stage2Code.GDmenashObjects4.length = 0;
gdjs.stage2Code.GDstage1backObjects1.length = 0;
gdjs.stage2Code.GDstage1backObjects2.length = 0;
gdjs.stage2Code.GDstage1backObjects3.length = 0;
gdjs.stage2Code.GDstage1backObjects4.length = 0;
gdjs.stage2Code.GDDisq1Objects1.length = 0;
gdjs.stage2Code.GDDisq1Objects2.length = 0;
gdjs.stage2Code.GDDisq1Objects3.length = 0;
gdjs.stage2Code.GDDisq1Objects4.length = 0;
gdjs.stage2Code.GDDisq2Objects1.length = 0;
gdjs.stage2Code.GDDisq2Objects2.length = 0;
gdjs.stage2Code.GDDisq2Objects3.length = 0;
gdjs.stage2Code.GDDisq2Objects4.length = 0;
gdjs.stage2Code.GDDisq3Objects1.length = 0;
gdjs.stage2Code.GDDisq3Objects2.length = 0;
gdjs.stage2Code.GDDisq3Objects3.length = 0;
gdjs.stage2Code.GDDisq3Objects4.length = 0;
gdjs.stage2Code.GDD9Objects1.length = 0;
gdjs.stage2Code.GDD9Objects2.length = 0;
gdjs.stage2Code.GDD9Objects3.length = 0;
gdjs.stage2Code.GDD9Objects4.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects1.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects2.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects3.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects4.length = 0;
gdjs.stage2Code.GDbackgdayObjects1.length = 0;
gdjs.stage2Code.GDbackgdayObjects2.length = 0;
gdjs.stage2Code.GDbackgdayObjects3.length = 0;
gdjs.stage2Code.GDbackgdayObjects4.length = 0;
gdjs.stage2Code.GDscoreclockObjects1.length = 0;
gdjs.stage2Code.GDscoreclockObjects2.length = 0;
gdjs.stage2Code.GDscoreclockObjects3.length = 0;
gdjs.stage2Code.GDscoreclockObjects4.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects1.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects2.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects3.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects4.length = 0;
gdjs.stage2Code.GDhadalObjects1.length = 0;
gdjs.stage2Code.GDhadalObjects2.length = 0;
gdjs.stage2Code.GDhadalObjects3.length = 0;
gdjs.stage2Code.GDhadalObjects4.length = 0;
gdjs.stage2Code.GDstartgameObjects1.length = 0;
gdjs.stage2Code.GDstartgameObjects2.length = 0;
gdjs.stage2Code.GDstartgameObjects3.length = 0;
gdjs.stage2Code.GDstartgameObjects4.length = 0;
gdjs.stage2Code.GDmenubuttonObjects1.length = 0;
gdjs.stage2Code.GDmenubuttonObjects2.length = 0;
gdjs.stage2Code.GDmenubuttonObjects3.length = 0;
gdjs.stage2Code.GDmenubuttonObjects4.length = 0;
gdjs.stage2Code.GDback2menuObjects1.length = 0;
gdjs.stage2Code.GDback2menuObjects2.length = 0;
gdjs.stage2Code.GDback2menuObjects3.length = 0;
gdjs.stage2Code.GDback2menuObjects4.length = 0;
gdjs.stage2Code.GDmenubannerObjects1.length = 0;
gdjs.stage2Code.GDmenubannerObjects2.length = 0;
gdjs.stage2Code.GDmenubannerObjects3.length = 0;
gdjs.stage2Code.GDmenubannerObjects4.length = 0;

gdjs.stage2Code.eventsList6(runtimeScene);
gdjs.stage2Code.GDstage2_9595backObjects1.length = 0;
gdjs.stage2Code.GDstage2_9595backObjects2.length = 0;
gdjs.stage2Code.GDstage2_9595backObjects3.length = 0;
gdjs.stage2Code.GDstage2_9595backObjects4.length = 0;
gdjs.stage2Code.GDoldObjects1.length = 0;
gdjs.stage2Code.GDoldObjects2.length = 0;
gdjs.stage2Code.GDoldObjects3.length = 0;
gdjs.stage2Code.GDoldObjects4.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects1.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects2.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects3.length = 0;
gdjs.stage2Code.GDFalseStartWarningObjects4.length = 0;
gdjs.stage2Code.GDbackgroundObjects1.length = 0;
gdjs.stage2Code.GDbackgroundObjects2.length = 0;
gdjs.stage2Code.GDbackgroundObjects3.length = 0;
gdjs.stage2Code.GDbackgroundObjects4.length = 0;
gdjs.stage2Code.GDoverlayObjects1.length = 0;
gdjs.stage2Code.GDoverlayObjects2.length = 0;
gdjs.stage2Code.GDoverlayObjects3.length = 0;
gdjs.stage2Code.GDoverlayObjects4.length = 0;
gdjs.stage2Code.GDwhiteflashObjects1.length = 0;
gdjs.stage2Code.GDwhiteflashObjects2.length = 0;
gdjs.stage2Code.GDwhiteflashObjects3.length = 0;
gdjs.stage2Code.GDwhiteflashObjects4.length = 0;
gdjs.stage2Code.GDmenashObjects1.length = 0;
gdjs.stage2Code.GDmenashObjects2.length = 0;
gdjs.stage2Code.GDmenashObjects3.length = 0;
gdjs.stage2Code.GDmenashObjects4.length = 0;
gdjs.stage2Code.GDstage1backObjects1.length = 0;
gdjs.stage2Code.GDstage1backObjects2.length = 0;
gdjs.stage2Code.GDstage1backObjects3.length = 0;
gdjs.stage2Code.GDstage1backObjects4.length = 0;
gdjs.stage2Code.GDDisq1Objects1.length = 0;
gdjs.stage2Code.GDDisq1Objects2.length = 0;
gdjs.stage2Code.GDDisq1Objects3.length = 0;
gdjs.stage2Code.GDDisq1Objects4.length = 0;
gdjs.stage2Code.GDDisq2Objects1.length = 0;
gdjs.stage2Code.GDDisq2Objects2.length = 0;
gdjs.stage2Code.GDDisq2Objects3.length = 0;
gdjs.stage2Code.GDDisq2Objects4.length = 0;
gdjs.stage2Code.GDDisq3Objects1.length = 0;
gdjs.stage2Code.GDDisq3Objects2.length = 0;
gdjs.stage2Code.GDDisq3Objects3.length = 0;
gdjs.stage2Code.GDDisq3Objects4.length = 0;
gdjs.stage2Code.GDD9Objects1.length = 0;
gdjs.stage2Code.GDD9Objects2.length = 0;
gdjs.stage2Code.GDD9Objects3.length = 0;
gdjs.stage2Code.GDD9Objects4.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects1.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects2.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects3.length = 0;
gdjs.stage2Code.GDStageTimerTextObjects4.length = 0;
gdjs.stage2Code.GDbackgdayObjects1.length = 0;
gdjs.stage2Code.GDbackgdayObjects2.length = 0;
gdjs.stage2Code.GDbackgdayObjects3.length = 0;
gdjs.stage2Code.GDbackgdayObjects4.length = 0;
gdjs.stage2Code.GDscoreclockObjects1.length = 0;
gdjs.stage2Code.GDscoreclockObjects2.length = 0;
gdjs.stage2Code.GDscoreclockObjects3.length = 0;
gdjs.stage2Code.GDscoreclockObjects4.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects1.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects2.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects3.length = 0;
gdjs.stage2Code.GDStageScoreTextObjects4.length = 0;
gdjs.stage2Code.GDhadalObjects1.length = 0;
gdjs.stage2Code.GDhadalObjects2.length = 0;
gdjs.stage2Code.GDhadalObjects3.length = 0;
gdjs.stage2Code.GDhadalObjects4.length = 0;
gdjs.stage2Code.GDstartgameObjects1.length = 0;
gdjs.stage2Code.GDstartgameObjects2.length = 0;
gdjs.stage2Code.GDstartgameObjects3.length = 0;
gdjs.stage2Code.GDstartgameObjects4.length = 0;
gdjs.stage2Code.GDmenubuttonObjects1.length = 0;
gdjs.stage2Code.GDmenubuttonObjects2.length = 0;
gdjs.stage2Code.GDmenubuttonObjects3.length = 0;
gdjs.stage2Code.GDmenubuttonObjects4.length = 0;
gdjs.stage2Code.GDback2menuObjects1.length = 0;
gdjs.stage2Code.GDback2menuObjects2.length = 0;
gdjs.stage2Code.GDback2menuObjects3.length = 0;
gdjs.stage2Code.GDback2menuObjects4.length = 0;
gdjs.stage2Code.GDmenubannerObjects1.length = 0;
gdjs.stage2Code.GDmenubannerObjects2.length = 0;
gdjs.stage2Code.GDmenubannerObjects3.length = 0;
gdjs.stage2Code.GDmenubannerObjects4.length = 0;


return;

}

gdjs['stage2Code'] = gdjs.stage2Code;
