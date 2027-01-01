gdjs.playerprofileCode = {};
gdjs.playerprofileCode.localVariables = [];
gdjs.playerprofileCode.idToCallbackMap = new Map();
gdjs.playerprofileCode.GDrecbackObjects1= [];
gdjs.playerprofileCode.GDrecbackObjects2= [];
gdjs.playerprofileCode.GDovermehObjects1= [];
gdjs.playerprofileCode.GDovermehObjects2= [];
gdjs.playerprofileCode.GDScore01TextObjects1= [];
gdjs.playerprofileCode.GDScore01TextObjects2= [];
gdjs.playerprofileCode.GDScore02TextObjects1= [];
gdjs.playerprofileCode.GDScore02TextObjects2= [];
gdjs.playerprofileCode.GDScore03TextObjects1= [];
gdjs.playerprofileCode.GDScore03TextObjects2= [];
gdjs.playerprofileCode.GDScore04TextObjects1= [];
gdjs.playerprofileCode.GDScore04TextObjects2= [];
gdjs.playerprofileCode.GDScore05TextObjects1= [];
gdjs.playerprofileCode.GDScore05TextObjects2= [];
gdjs.playerprofileCode.GDScore06TextObjects1= [];
gdjs.playerprofileCode.GDScore06TextObjects2= [];
gdjs.playerprofileCode.GDScore07TextObjects1= [];
gdjs.playerprofileCode.GDScore07TextObjects2= [];
gdjs.playerprofileCode.GDScore08TextObjects1= [];
gdjs.playerprofileCode.GDScore08TextObjects2= [];
gdjs.playerprofileCode.GDScore09TextObjects1= [];
gdjs.playerprofileCode.GDScore09TextObjects2= [];
gdjs.playerprofileCode.GDScore10TextObjects1= [];
gdjs.playerprofileCode.GDScore10TextObjects2= [];
gdjs.playerprofileCode.GDTotalScoreTextObjects1= [];
gdjs.playerprofileCode.GDTotalScoreTextObjects2= [];
gdjs.playerprofileCode.GDbackgroundObjects1= [];
gdjs.playerprofileCode.GDbackgroundObjects2= [];
gdjs.playerprofileCode.GDoverlayObjects1= [];
gdjs.playerprofileCode.GDoverlayObjects2= [];
gdjs.playerprofileCode.GDwhiteflashObjects1= [];
gdjs.playerprofileCode.GDwhiteflashObjects2= [];
gdjs.playerprofileCode.GDmenashObjects1= [];
gdjs.playerprofileCode.GDmenashObjects2= [];
gdjs.playerprofileCode.GDstage1backObjects1= [];
gdjs.playerprofileCode.GDstage1backObjects2= [];
gdjs.playerprofileCode.GDDisq1Objects1= [];
gdjs.playerprofileCode.GDDisq1Objects2= [];
gdjs.playerprofileCode.GDDisq2Objects1= [];
gdjs.playerprofileCode.GDDisq2Objects2= [];
gdjs.playerprofileCode.GDDisq3Objects1= [];
gdjs.playerprofileCode.GDDisq3Objects2= [];
gdjs.playerprofileCode.GDD9Objects1= [];
gdjs.playerprofileCode.GDD9Objects2= [];
gdjs.playerprofileCode.GDStageTimerTextObjects1= [];
gdjs.playerprofileCode.GDStageTimerTextObjects2= [];
gdjs.playerprofileCode.GDbackgdayObjects1= [];
gdjs.playerprofileCode.GDbackgdayObjects2= [];
gdjs.playerprofileCode.GDscoreclockObjects1= [];
gdjs.playerprofileCode.GDscoreclockObjects2= [];
gdjs.playerprofileCode.GDStageScoreTextObjects1= [];
gdjs.playerprofileCode.GDStageScoreTextObjects2= [];
gdjs.playerprofileCode.GDhadalObjects1= [];
gdjs.playerprofileCode.GDhadalObjects2= [];
gdjs.playerprofileCode.GDstartgameObjects1= [];
gdjs.playerprofileCode.GDstartgameObjects2= [];
gdjs.playerprofileCode.GDmenubuttonObjects1= [];
gdjs.playerprofileCode.GDmenubuttonObjects2= [];
gdjs.playerprofileCode.GDback2menuObjects1= [];
gdjs.playerprofileCode.GDback2menuObjects2= [];
gdjs.playerprofileCode.GDmenubannerObjects1= [];
gdjs.playerprofileCode.GDmenubannerObjects2= [];


gdjs.playerprofileCode.asyncCallback29733236 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.playerprofileCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "mainmenu", false);
}
gdjs.playerprofileCode.localVariables.length = 0;
}
gdjs.playerprofileCode.idToCallbackMap.set(29733236, gdjs.playerprofileCode.asyncCallback29733236);
gdjs.playerprofileCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.playerprofileCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.playerprofileCode.asyncCallback29733236(runtimeScene, asyncObjectsList)), 29733236, asyncObjectsList);
}
}

}


};gdjs.playerprofileCode.mapOfGDgdjs_9546playerprofileCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.playerprofileCode.GDmenubuttonObjects1});
gdjs.playerprofileCode.mapOfGDgdjs_9546playerprofileCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.playerprofileCode.GDmenubuttonObjects1});
gdjs.playerprofileCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Score01Text"), gdjs.playerprofileCode.GDScore01TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score02Text"), gdjs.playerprofileCode.GDScore02TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score03Text"), gdjs.playerprofileCode.GDScore03TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score04Text"), gdjs.playerprofileCode.GDScore04TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score05Text"), gdjs.playerprofileCode.GDScore05TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score06Text"), gdjs.playerprofileCode.GDScore06TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score07Text"), gdjs.playerprofileCode.GDScore07TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score08Text"), gdjs.playerprofileCode.GDScore08TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score09Text"), gdjs.playerprofileCode.GDScore09TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score10Text"), gdjs.playerprofileCode.GDScore10TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("TotalScoreText"), gdjs.playerprofileCode.GDTotalScoreTextObjects1);
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage1Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(10));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage2Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(9));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage3Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(8));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage4Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(7));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage5Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(6));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage6Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(5));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage7Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage8Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(3));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage9Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(2));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastStage10Score", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("PlayerProfile", "LastTotalScore", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0));
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore01TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore01TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore02TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore02TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore03TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore03TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore04TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore04TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore05TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore05TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore06TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore06TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore07TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore07TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore08TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore08TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore09TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore09TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDScore10TextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDScore10TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.playerprofileCode.GDTotalScoreTextObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDTotalScoreTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()));
}
}

{ //Subevents
gdjs.playerprofileCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.playerprofileCode.GDmenubuttonObjects1);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.playerprofileCode.mapOfGDgdjs_9546playerprofileCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.playerprofileCode.GDmenubuttonObjects1.length;i<l;++i) {
    if ( gdjs.playerprofileCode.GDmenubuttonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.playerprofileCode.GDmenubuttonObjects1[k] = gdjs.playerprofileCode.GDmenubuttonObjects1[i];
        ++k;
    }
}
gdjs.playerprofileCode.GDmenubuttonObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "mainmenu", false);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.playerprofileCode.GDmenubuttonObjects1);
{for(var i = 0, len = gdjs.playerprofileCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.playerprofileCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.playerprofileCode.mapOfGDgdjs_9546playerprofileCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.playerprofileCode.GDmenubuttonObjects1 */
{for(var i = 0, len = gdjs.playerprofileCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.playerprofileCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}

}

};

gdjs.playerprofileCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.playerprofileCode.GDrecbackObjects1.length = 0;
gdjs.playerprofileCode.GDrecbackObjects2.length = 0;
gdjs.playerprofileCode.GDovermehObjects1.length = 0;
gdjs.playerprofileCode.GDovermehObjects2.length = 0;
gdjs.playerprofileCode.GDScore01TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore01TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore02TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore02TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore03TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore03TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore04TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore04TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore05TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore05TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore06TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore06TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore07TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore07TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore08TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore08TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore09TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore09TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore10TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore10TextObjects2.length = 0;
gdjs.playerprofileCode.GDTotalScoreTextObjects1.length = 0;
gdjs.playerprofileCode.GDTotalScoreTextObjects2.length = 0;
gdjs.playerprofileCode.GDbackgroundObjects1.length = 0;
gdjs.playerprofileCode.GDbackgroundObjects2.length = 0;
gdjs.playerprofileCode.GDoverlayObjects1.length = 0;
gdjs.playerprofileCode.GDoverlayObjects2.length = 0;
gdjs.playerprofileCode.GDwhiteflashObjects1.length = 0;
gdjs.playerprofileCode.GDwhiteflashObjects2.length = 0;
gdjs.playerprofileCode.GDmenashObjects1.length = 0;
gdjs.playerprofileCode.GDmenashObjects2.length = 0;
gdjs.playerprofileCode.GDstage1backObjects1.length = 0;
gdjs.playerprofileCode.GDstage1backObjects2.length = 0;
gdjs.playerprofileCode.GDDisq1Objects1.length = 0;
gdjs.playerprofileCode.GDDisq1Objects2.length = 0;
gdjs.playerprofileCode.GDDisq2Objects1.length = 0;
gdjs.playerprofileCode.GDDisq2Objects2.length = 0;
gdjs.playerprofileCode.GDDisq3Objects1.length = 0;
gdjs.playerprofileCode.GDDisq3Objects2.length = 0;
gdjs.playerprofileCode.GDD9Objects1.length = 0;
gdjs.playerprofileCode.GDD9Objects2.length = 0;
gdjs.playerprofileCode.GDStageTimerTextObjects1.length = 0;
gdjs.playerprofileCode.GDStageTimerTextObjects2.length = 0;
gdjs.playerprofileCode.GDbackgdayObjects1.length = 0;
gdjs.playerprofileCode.GDbackgdayObjects2.length = 0;
gdjs.playerprofileCode.GDscoreclockObjects1.length = 0;
gdjs.playerprofileCode.GDscoreclockObjects2.length = 0;
gdjs.playerprofileCode.GDStageScoreTextObjects1.length = 0;
gdjs.playerprofileCode.GDStageScoreTextObjects2.length = 0;
gdjs.playerprofileCode.GDhadalObjects1.length = 0;
gdjs.playerprofileCode.GDhadalObjects2.length = 0;
gdjs.playerprofileCode.GDstartgameObjects1.length = 0;
gdjs.playerprofileCode.GDstartgameObjects2.length = 0;
gdjs.playerprofileCode.GDmenubuttonObjects1.length = 0;
gdjs.playerprofileCode.GDmenubuttonObjects2.length = 0;
gdjs.playerprofileCode.GDback2menuObjects1.length = 0;
gdjs.playerprofileCode.GDback2menuObjects2.length = 0;
gdjs.playerprofileCode.GDmenubannerObjects1.length = 0;
gdjs.playerprofileCode.GDmenubannerObjects2.length = 0;

gdjs.playerprofileCode.eventsList1(runtimeScene);
gdjs.playerprofileCode.GDrecbackObjects1.length = 0;
gdjs.playerprofileCode.GDrecbackObjects2.length = 0;
gdjs.playerprofileCode.GDovermehObjects1.length = 0;
gdjs.playerprofileCode.GDovermehObjects2.length = 0;
gdjs.playerprofileCode.GDScore01TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore01TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore02TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore02TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore03TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore03TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore04TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore04TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore05TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore05TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore06TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore06TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore07TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore07TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore08TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore08TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore09TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore09TextObjects2.length = 0;
gdjs.playerprofileCode.GDScore10TextObjects1.length = 0;
gdjs.playerprofileCode.GDScore10TextObjects2.length = 0;
gdjs.playerprofileCode.GDTotalScoreTextObjects1.length = 0;
gdjs.playerprofileCode.GDTotalScoreTextObjects2.length = 0;
gdjs.playerprofileCode.GDbackgroundObjects1.length = 0;
gdjs.playerprofileCode.GDbackgroundObjects2.length = 0;
gdjs.playerprofileCode.GDoverlayObjects1.length = 0;
gdjs.playerprofileCode.GDoverlayObjects2.length = 0;
gdjs.playerprofileCode.GDwhiteflashObjects1.length = 0;
gdjs.playerprofileCode.GDwhiteflashObjects2.length = 0;
gdjs.playerprofileCode.GDmenashObjects1.length = 0;
gdjs.playerprofileCode.GDmenashObjects2.length = 0;
gdjs.playerprofileCode.GDstage1backObjects1.length = 0;
gdjs.playerprofileCode.GDstage1backObjects2.length = 0;
gdjs.playerprofileCode.GDDisq1Objects1.length = 0;
gdjs.playerprofileCode.GDDisq1Objects2.length = 0;
gdjs.playerprofileCode.GDDisq2Objects1.length = 0;
gdjs.playerprofileCode.GDDisq2Objects2.length = 0;
gdjs.playerprofileCode.GDDisq3Objects1.length = 0;
gdjs.playerprofileCode.GDDisq3Objects2.length = 0;
gdjs.playerprofileCode.GDD9Objects1.length = 0;
gdjs.playerprofileCode.GDD9Objects2.length = 0;
gdjs.playerprofileCode.GDStageTimerTextObjects1.length = 0;
gdjs.playerprofileCode.GDStageTimerTextObjects2.length = 0;
gdjs.playerprofileCode.GDbackgdayObjects1.length = 0;
gdjs.playerprofileCode.GDbackgdayObjects2.length = 0;
gdjs.playerprofileCode.GDscoreclockObjects1.length = 0;
gdjs.playerprofileCode.GDscoreclockObjects2.length = 0;
gdjs.playerprofileCode.GDStageScoreTextObjects1.length = 0;
gdjs.playerprofileCode.GDStageScoreTextObjects2.length = 0;
gdjs.playerprofileCode.GDhadalObjects1.length = 0;
gdjs.playerprofileCode.GDhadalObjects2.length = 0;
gdjs.playerprofileCode.GDstartgameObjects1.length = 0;
gdjs.playerprofileCode.GDstartgameObjects2.length = 0;
gdjs.playerprofileCode.GDmenubuttonObjects1.length = 0;
gdjs.playerprofileCode.GDmenubuttonObjects2.length = 0;
gdjs.playerprofileCode.GDback2menuObjects1.length = 0;
gdjs.playerprofileCode.GDback2menuObjects2.length = 0;
gdjs.playerprofileCode.GDmenubannerObjects1.length = 0;
gdjs.playerprofileCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['playerprofileCode'] = gdjs.playerprofileCode;
