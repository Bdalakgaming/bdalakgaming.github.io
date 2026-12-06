gdjs.stage1_95introCode = {};
gdjs.stage1_95introCode.localVariables = [];
gdjs.stage1_95introCode.idToCallbackMap = new Map();
gdjs.stage1_95introCode.GDoverlay2Objects1= [];
gdjs.stage1_95introCode.GDoverlay2Objects2= [];
gdjs.stage1_95introCode.GDmoles_9595introObjects1= [];
gdjs.stage1_95introCode.GDmoles_9595introObjects2= [];
gdjs.stage1_95introCode.GDwacktextObjects1= [];
gdjs.stage1_95introCode.GDwacktextObjects2= [];
gdjs.stage1_95introCode.GDbackgroundObjects1= [];
gdjs.stage1_95introCode.GDbackgroundObjects2= [];
gdjs.stage1_95introCode.GDoverlayObjects1= [];
gdjs.stage1_95introCode.GDoverlayObjects2= [];
gdjs.stage1_95introCode.GDwhiteflashObjects1= [];
gdjs.stage1_95introCode.GDwhiteflashObjects2= [];
gdjs.stage1_95introCode.GDmenashObjects1= [];
gdjs.stage1_95introCode.GDmenashObjects2= [];
gdjs.stage1_95introCode.GDstage1backObjects1= [];
gdjs.stage1_95introCode.GDstage1backObjects2= [];
gdjs.stage1_95introCode.GDDisq1Objects1= [];
gdjs.stage1_95introCode.GDDisq1Objects2= [];
gdjs.stage1_95introCode.GDDisq2Objects1= [];
gdjs.stage1_95introCode.GDDisq2Objects2= [];
gdjs.stage1_95introCode.GDDisq3Objects1= [];
gdjs.stage1_95introCode.GDDisq3Objects2= [];
gdjs.stage1_95introCode.GDD9Objects1= [];
gdjs.stage1_95introCode.GDD9Objects2= [];
gdjs.stage1_95introCode.GDStageTimerTextObjects1= [];
gdjs.stage1_95introCode.GDStageTimerTextObjects2= [];
gdjs.stage1_95introCode.GDbackgdayObjects1= [];
gdjs.stage1_95introCode.GDbackgdayObjects2= [];
gdjs.stage1_95introCode.GDscoreclockObjects1= [];
gdjs.stage1_95introCode.GDscoreclockObjects2= [];
gdjs.stage1_95introCode.GDStageScoreTextObjects1= [];
gdjs.stage1_95introCode.GDStageScoreTextObjects2= [];
gdjs.stage1_95introCode.GDhadalObjects1= [];
gdjs.stage1_95introCode.GDhadalObjects2= [];
gdjs.stage1_95introCode.GDstartgameObjects1= [];
gdjs.stage1_95introCode.GDstartgameObjects2= [];
gdjs.stage1_95introCode.GDmenubuttonObjects1= [];
gdjs.stage1_95introCode.GDmenubuttonObjects2= [];
gdjs.stage1_95introCode.GDback2menuObjects1= [];
gdjs.stage1_95introCode.GDback2menuObjects2= [];
gdjs.stage1_95introCode.GDmenubannerObjects1= [];
gdjs.stage1_95introCode.GDmenubannerObjects2= [];


gdjs.stage1_95introCode.asyncCallback28142796 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.stage1_95introCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("wacktext"), gdjs.stage1_95introCode.GDwacktextObjects2);

{for(var i = 0, len = gdjs.stage1_95introCode.GDwacktextObjects2.length ;i < len;++i) {
    gdjs.stage1_95introCode.GDwacktextObjects2[i].getBehavior("Tween").addObjectScaleTween3("small", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1, false, false);
}
}
gdjs.stage1_95introCode.localVariables.length = 0;
}
gdjs.stage1_95introCode.idToCallbackMap.set(28142796, gdjs.stage1_95introCode.asyncCallback28142796);
gdjs.stage1_95introCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.stage1_95introCode.localVariables);
for (const obj of gdjs.stage1_95introCode.GDwacktextObjects1) asyncObjectsList.addObject("wacktext", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.stage1_95introCode.asyncCallback28142796(runtimeScene, asyncObjectsList)), 28142796, asyncObjectsList);
}
}

}


};gdjs.stage1_95introCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.stage1_95introCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.stage1_95introCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage1", false);
}
}

}


};gdjs.stage1_95introCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("wacktext"), gdjs.stage1_95introCode.GDwacktextObjects1);
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "background", null);
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "stage1");
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "level1.mp3", 2, true, 80, 1);
}
{for(var i = 0, len = gdjs.stage1_95introCode.GDwacktextObjects1.length ;i < len;++i) {
    gdjs.stage1_95introCode.GDwacktextObjects1[i].getBehavior("Scale").setScale(300);
}
}

{ //Subevents
gdjs.stage1_95introCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("wacktext"), gdjs.stage1_95introCode.GDwacktextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage1_95introCode.GDwacktextObjects1.length;i<l;++i) {
    if ( gdjs.stage1_95introCode.GDwacktextObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.stage1_95introCode.GDwacktextObjects1[k] = gdjs.stage1_95introCode.GDwacktextObjects1[i];
        ++k;
    }
}
gdjs.stage1_95introCode.GDwacktextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28134804);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0, 0, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("wacktext"), gdjs.stage1_95introCode.GDwacktextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage1_95introCode.GDwacktextObjects1.length;i<l;++i) {
    if ( gdjs.stage1_95introCode.GDwacktextObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.stage1_95introCode.GDwacktextObjects1[k] = gdjs.stage1_95introCode.GDwacktextObjects1[i];
        ++k;
    }
}
gdjs.stage1_95introCode.GDwacktextObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage1_95introCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.stage1_95introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.stage1_95introCode.GDoverlay2Objects1.length = 0;
gdjs.stage1_95introCode.GDoverlay2Objects2.length = 0;
gdjs.stage1_95introCode.GDmoles_9595introObjects1.length = 0;
gdjs.stage1_95introCode.GDmoles_9595introObjects2.length = 0;
gdjs.stage1_95introCode.GDwacktextObjects1.length = 0;
gdjs.stage1_95introCode.GDwacktextObjects2.length = 0;
gdjs.stage1_95introCode.GDbackgroundObjects1.length = 0;
gdjs.stage1_95introCode.GDbackgroundObjects2.length = 0;
gdjs.stage1_95introCode.GDoverlayObjects1.length = 0;
gdjs.stage1_95introCode.GDoverlayObjects2.length = 0;
gdjs.stage1_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.stage1_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.stage1_95introCode.GDmenashObjects1.length = 0;
gdjs.stage1_95introCode.GDmenashObjects2.length = 0;
gdjs.stage1_95introCode.GDstage1backObjects1.length = 0;
gdjs.stage1_95introCode.GDstage1backObjects2.length = 0;
gdjs.stage1_95introCode.GDDisq1Objects1.length = 0;
gdjs.stage1_95introCode.GDDisq1Objects2.length = 0;
gdjs.stage1_95introCode.GDDisq2Objects1.length = 0;
gdjs.stage1_95introCode.GDDisq2Objects2.length = 0;
gdjs.stage1_95introCode.GDDisq3Objects1.length = 0;
gdjs.stage1_95introCode.GDDisq3Objects2.length = 0;
gdjs.stage1_95introCode.GDD9Objects1.length = 0;
gdjs.stage1_95introCode.GDD9Objects2.length = 0;
gdjs.stage1_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage1_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage1_95introCode.GDbackgdayObjects1.length = 0;
gdjs.stage1_95introCode.GDbackgdayObjects2.length = 0;
gdjs.stage1_95introCode.GDscoreclockObjects1.length = 0;
gdjs.stage1_95introCode.GDscoreclockObjects2.length = 0;
gdjs.stage1_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage1_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage1_95introCode.GDhadalObjects1.length = 0;
gdjs.stage1_95introCode.GDhadalObjects2.length = 0;
gdjs.stage1_95introCode.GDstartgameObjects1.length = 0;
gdjs.stage1_95introCode.GDstartgameObjects2.length = 0;
gdjs.stage1_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.stage1_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.stage1_95introCode.GDback2menuObjects1.length = 0;
gdjs.stage1_95introCode.GDback2menuObjects2.length = 0;
gdjs.stage1_95introCode.GDmenubannerObjects1.length = 0;
gdjs.stage1_95introCode.GDmenubannerObjects2.length = 0;

gdjs.stage1_95introCode.eventsList3(runtimeScene);
gdjs.stage1_95introCode.GDoverlay2Objects1.length = 0;
gdjs.stage1_95introCode.GDoverlay2Objects2.length = 0;
gdjs.stage1_95introCode.GDmoles_9595introObjects1.length = 0;
gdjs.stage1_95introCode.GDmoles_9595introObjects2.length = 0;
gdjs.stage1_95introCode.GDwacktextObjects1.length = 0;
gdjs.stage1_95introCode.GDwacktextObjects2.length = 0;
gdjs.stage1_95introCode.GDbackgroundObjects1.length = 0;
gdjs.stage1_95introCode.GDbackgroundObjects2.length = 0;
gdjs.stage1_95introCode.GDoverlayObjects1.length = 0;
gdjs.stage1_95introCode.GDoverlayObjects2.length = 0;
gdjs.stage1_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.stage1_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.stage1_95introCode.GDmenashObjects1.length = 0;
gdjs.stage1_95introCode.GDmenashObjects2.length = 0;
gdjs.stage1_95introCode.GDstage1backObjects1.length = 0;
gdjs.stage1_95introCode.GDstage1backObjects2.length = 0;
gdjs.stage1_95introCode.GDDisq1Objects1.length = 0;
gdjs.stage1_95introCode.GDDisq1Objects2.length = 0;
gdjs.stage1_95introCode.GDDisq2Objects1.length = 0;
gdjs.stage1_95introCode.GDDisq2Objects2.length = 0;
gdjs.stage1_95introCode.GDDisq3Objects1.length = 0;
gdjs.stage1_95introCode.GDDisq3Objects2.length = 0;
gdjs.stage1_95introCode.GDD9Objects1.length = 0;
gdjs.stage1_95introCode.GDD9Objects2.length = 0;
gdjs.stage1_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage1_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage1_95introCode.GDbackgdayObjects1.length = 0;
gdjs.stage1_95introCode.GDbackgdayObjects2.length = 0;
gdjs.stage1_95introCode.GDscoreclockObjects1.length = 0;
gdjs.stage1_95introCode.GDscoreclockObjects2.length = 0;
gdjs.stage1_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage1_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage1_95introCode.GDhadalObjects1.length = 0;
gdjs.stage1_95introCode.GDhadalObjects2.length = 0;
gdjs.stage1_95introCode.GDstartgameObjects1.length = 0;
gdjs.stage1_95introCode.GDstartgameObjects2.length = 0;
gdjs.stage1_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.stage1_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.stage1_95introCode.GDback2menuObjects1.length = 0;
gdjs.stage1_95introCode.GDback2menuObjects2.length = 0;
gdjs.stage1_95introCode.GDmenubannerObjects1.length = 0;
gdjs.stage1_95introCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['stage1_95introCode'] = gdjs.stage1_95introCode;
