gdjs.stage2_95introCode = {};
gdjs.stage2_95introCode.localVariables = [];
gdjs.stage2_95introCode.idToCallbackMap = new Map();
gdjs.stage2_95introCode.GDstage2_9595backObjects1= [];
gdjs.stage2_95introCode.GDstage2_9595backObjects2= [];
gdjs.stage2_95introCode.GDstage2_9595ovrObjects1= [];
gdjs.stage2_95introCode.GDstage2_9595ovrObjects2= [];
gdjs.stage2_95introCode.GDstage2D9backObjects1= [];
gdjs.stage2_95introCode.GDstage2D9backObjects2= [];
gdjs.stage2_95introCode.GDbackgroundObjects1= [];
gdjs.stage2_95introCode.GDbackgroundObjects2= [];
gdjs.stage2_95introCode.GDoverlayObjects1= [];
gdjs.stage2_95introCode.GDoverlayObjects2= [];
gdjs.stage2_95introCode.GDwhiteflashObjects1= [];
gdjs.stage2_95introCode.GDwhiteflashObjects2= [];
gdjs.stage2_95introCode.GDmenashObjects1= [];
gdjs.stage2_95introCode.GDmenashObjects2= [];
gdjs.stage2_95introCode.GDstage1backObjects1= [];
gdjs.stage2_95introCode.GDstage1backObjects2= [];
gdjs.stage2_95introCode.GDDisq1Objects1= [];
gdjs.stage2_95introCode.GDDisq1Objects2= [];
gdjs.stage2_95introCode.GDDisq2Objects1= [];
gdjs.stage2_95introCode.GDDisq2Objects2= [];
gdjs.stage2_95introCode.GDDisq3Objects1= [];
gdjs.stage2_95introCode.GDDisq3Objects2= [];
gdjs.stage2_95introCode.GDD9Objects1= [];
gdjs.stage2_95introCode.GDD9Objects2= [];
gdjs.stage2_95introCode.GDStageTimerTextObjects1= [];
gdjs.stage2_95introCode.GDStageTimerTextObjects2= [];
gdjs.stage2_95introCode.GDbackgdayObjects1= [];
gdjs.stage2_95introCode.GDbackgdayObjects2= [];
gdjs.stage2_95introCode.GDscoreclockObjects1= [];
gdjs.stage2_95introCode.GDscoreclockObjects2= [];
gdjs.stage2_95introCode.GDStageScoreTextObjects1= [];
gdjs.stage2_95introCode.GDStageScoreTextObjects2= [];
gdjs.stage2_95introCode.GDhadalObjects1= [];
gdjs.stage2_95introCode.GDhadalObjects2= [];
gdjs.stage2_95introCode.GDstartgameObjects1= [];
gdjs.stage2_95introCode.GDstartgameObjects2= [];
gdjs.stage2_95introCode.GDmenubuttonObjects1= [];
gdjs.stage2_95introCode.GDmenubuttonObjects2= [];
gdjs.stage2_95introCode.GDback2menuObjects1= [];
gdjs.stage2_95introCode.GDback2menuObjects2= [];
gdjs.stage2_95introCode.GDmenubannerObjects1= [];
gdjs.stage2_95introCode.GDmenubannerObjects2= [];


gdjs.stage2_95introCode.asyncCallback28817300 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.stage2_95introCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("stage2_ovr"), gdjs.stage2_95introCode.GDstage2_9595ovrObjects2);

{for(var i = 0, len = gdjs.stage2_95introCode.GDstage2_9595ovrObjects2.length ;i < len;++i) {
    gdjs.stage2_95introCode.GDstage2_9595ovrObjects2[i].getBehavior("Tween").addObjectScaleTween3("small", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1, false, false);
}
}
gdjs.stage2_95introCode.localVariables.length = 0;
}
gdjs.stage2_95introCode.idToCallbackMap.set(28817300, gdjs.stage2_95introCode.asyncCallback28817300);
gdjs.stage2_95introCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.stage2_95introCode.localVariables);
for (const obj of gdjs.stage2_95introCode.GDstage2_9595ovrObjects1) asyncObjectsList.addObject("stage2_ovr", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.stage2_95introCode.asyncCallback28817300(runtimeScene, asyncObjectsList)), 28817300, asyncObjectsList);
}
}

}


};gdjs.stage2_95introCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.stage2_95introCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.stage2_95introCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage2", false);
}
}

}


};gdjs.stage2_95introCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("stage2_ovr"), gdjs.stage2_95introCode.GDstage2_9595ovrObjects1);
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "background", null);
}
{for(var i = 0, len = gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length ;i < len;++i) {
    gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[i].getBehavior("Scale").setScale(300);
}
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "stage2");
}

{ //Subevents
gdjs.stage2_95introCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("stage2_ovr"), gdjs.stage2_95introCode.GDstage2_9595ovrObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length;i<l;++i) {
    if ( gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[k] = gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[i];
        ++k;
    }
}
gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28818716);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0, 0, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("stage2_ovr"), gdjs.stage2_95introCode.GDstage2_9595ovrObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length;i<l;++i) {
    if ( gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[k] = gdjs.stage2_95introCode.GDstage2_9595ovrObjects1[i];
        ++k;
    }
}
gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage2_95introCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.stage2_95introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.stage2_95introCode.GDstage2_9595backObjects1.length = 0;
gdjs.stage2_95introCode.GDstage2_9595backObjects2.length = 0;
gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length = 0;
gdjs.stage2_95introCode.GDstage2_9595ovrObjects2.length = 0;
gdjs.stage2_95introCode.GDstage2D9backObjects1.length = 0;
gdjs.stage2_95introCode.GDstage2D9backObjects2.length = 0;
gdjs.stage2_95introCode.GDbackgroundObjects1.length = 0;
gdjs.stage2_95introCode.GDbackgroundObjects2.length = 0;
gdjs.stage2_95introCode.GDoverlayObjects1.length = 0;
gdjs.stage2_95introCode.GDoverlayObjects2.length = 0;
gdjs.stage2_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.stage2_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.stage2_95introCode.GDmenashObjects1.length = 0;
gdjs.stage2_95introCode.GDmenashObjects2.length = 0;
gdjs.stage2_95introCode.GDstage1backObjects1.length = 0;
gdjs.stage2_95introCode.GDstage1backObjects2.length = 0;
gdjs.stage2_95introCode.GDDisq1Objects1.length = 0;
gdjs.stage2_95introCode.GDDisq1Objects2.length = 0;
gdjs.stage2_95introCode.GDDisq2Objects1.length = 0;
gdjs.stage2_95introCode.GDDisq2Objects2.length = 0;
gdjs.stage2_95introCode.GDDisq3Objects1.length = 0;
gdjs.stage2_95introCode.GDDisq3Objects2.length = 0;
gdjs.stage2_95introCode.GDD9Objects1.length = 0;
gdjs.stage2_95introCode.GDD9Objects2.length = 0;
gdjs.stage2_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage2_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage2_95introCode.GDbackgdayObjects1.length = 0;
gdjs.stage2_95introCode.GDbackgdayObjects2.length = 0;
gdjs.stage2_95introCode.GDscoreclockObjects1.length = 0;
gdjs.stage2_95introCode.GDscoreclockObjects2.length = 0;
gdjs.stage2_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage2_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage2_95introCode.GDhadalObjects1.length = 0;
gdjs.stage2_95introCode.GDhadalObjects2.length = 0;
gdjs.stage2_95introCode.GDstartgameObjects1.length = 0;
gdjs.stage2_95introCode.GDstartgameObjects2.length = 0;
gdjs.stage2_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.stage2_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.stage2_95introCode.GDback2menuObjects1.length = 0;
gdjs.stage2_95introCode.GDback2menuObjects2.length = 0;
gdjs.stage2_95introCode.GDmenubannerObjects1.length = 0;
gdjs.stage2_95introCode.GDmenubannerObjects2.length = 0;

gdjs.stage2_95introCode.eventsList3(runtimeScene);
gdjs.stage2_95introCode.GDstage2_9595backObjects1.length = 0;
gdjs.stage2_95introCode.GDstage2_9595backObjects2.length = 0;
gdjs.stage2_95introCode.GDstage2_9595ovrObjects1.length = 0;
gdjs.stage2_95introCode.GDstage2_9595ovrObjects2.length = 0;
gdjs.stage2_95introCode.GDstage2D9backObjects1.length = 0;
gdjs.stage2_95introCode.GDstage2D9backObjects2.length = 0;
gdjs.stage2_95introCode.GDbackgroundObjects1.length = 0;
gdjs.stage2_95introCode.GDbackgroundObjects2.length = 0;
gdjs.stage2_95introCode.GDoverlayObjects1.length = 0;
gdjs.stage2_95introCode.GDoverlayObjects2.length = 0;
gdjs.stage2_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.stage2_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.stage2_95introCode.GDmenashObjects1.length = 0;
gdjs.stage2_95introCode.GDmenashObjects2.length = 0;
gdjs.stage2_95introCode.GDstage1backObjects1.length = 0;
gdjs.stage2_95introCode.GDstage1backObjects2.length = 0;
gdjs.stage2_95introCode.GDDisq1Objects1.length = 0;
gdjs.stage2_95introCode.GDDisq1Objects2.length = 0;
gdjs.stage2_95introCode.GDDisq2Objects1.length = 0;
gdjs.stage2_95introCode.GDDisq2Objects2.length = 0;
gdjs.stage2_95introCode.GDDisq3Objects1.length = 0;
gdjs.stage2_95introCode.GDDisq3Objects2.length = 0;
gdjs.stage2_95introCode.GDD9Objects1.length = 0;
gdjs.stage2_95introCode.GDD9Objects2.length = 0;
gdjs.stage2_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage2_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage2_95introCode.GDbackgdayObjects1.length = 0;
gdjs.stage2_95introCode.GDbackgdayObjects2.length = 0;
gdjs.stage2_95introCode.GDscoreclockObjects1.length = 0;
gdjs.stage2_95introCode.GDscoreclockObjects2.length = 0;
gdjs.stage2_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage2_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage2_95introCode.GDhadalObjects1.length = 0;
gdjs.stage2_95introCode.GDhadalObjects2.length = 0;
gdjs.stage2_95introCode.GDstartgameObjects1.length = 0;
gdjs.stage2_95introCode.GDstartgameObjects2.length = 0;
gdjs.stage2_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.stage2_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.stage2_95introCode.GDback2menuObjects1.length = 0;
gdjs.stage2_95introCode.GDback2menuObjects2.length = 0;
gdjs.stage2_95introCode.GDmenubannerObjects1.length = 0;
gdjs.stage2_95introCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['stage2_95introCode'] = gdjs.stage2_95introCode;
