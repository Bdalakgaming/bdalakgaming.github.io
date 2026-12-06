gdjs.STAGE8_95INTROCode = {};
gdjs.STAGE8_95INTROCode.localVariables = [];
gdjs.STAGE8_95INTROCode.idToCallbackMap = new Map();
gdjs.STAGE8_95INTROCode.GDstage8backObjects1= [];
gdjs.STAGE8_95INTROCode.GDstage8backObjects2= [];
gdjs.STAGE8_95INTROCode.GDstage8overObjects1= [];
gdjs.STAGE8_95INTROCode.GDstage8overObjects2= [];
gdjs.STAGE8_95INTROCode.GDbackgroundObjects1= [];
gdjs.STAGE8_95INTROCode.GDbackgroundObjects2= [];
gdjs.STAGE8_95INTROCode.GDoverlayObjects1= [];
gdjs.STAGE8_95INTROCode.GDoverlayObjects2= [];
gdjs.STAGE8_95INTROCode.GDwhiteflashObjects1= [];
gdjs.STAGE8_95INTROCode.GDwhiteflashObjects2= [];
gdjs.STAGE8_95INTROCode.GDmenashObjects1= [];
gdjs.STAGE8_95INTROCode.GDmenashObjects2= [];
gdjs.STAGE8_95INTROCode.GDstage1backObjects1= [];
gdjs.STAGE8_95INTROCode.GDstage1backObjects2= [];
gdjs.STAGE8_95INTROCode.GDDisq1Objects1= [];
gdjs.STAGE8_95INTROCode.GDDisq1Objects2= [];
gdjs.STAGE8_95INTROCode.GDDisq2Objects1= [];
gdjs.STAGE8_95INTROCode.GDDisq2Objects2= [];
gdjs.STAGE8_95INTROCode.GDDisq3Objects1= [];
gdjs.STAGE8_95INTROCode.GDDisq3Objects2= [];
gdjs.STAGE8_95INTROCode.GDD9Objects1= [];
gdjs.STAGE8_95INTROCode.GDD9Objects2= [];
gdjs.STAGE8_95INTROCode.GDStageTimerTextObjects1= [];
gdjs.STAGE8_95INTROCode.GDStageTimerTextObjects2= [];
gdjs.STAGE8_95INTROCode.GDbackgdayObjects1= [];
gdjs.STAGE8_95INTROCode.GDbackgdayObjects2= [];
gdjs.STAGE8_95INTROCode.GDscoreclockObjects1= [];
gdjs.STAGE8_95INTROCode.GDscoreclockObjects2= [];
gdjs.STAGE8_95INTROCode.GDStageScoreTextObjects1= [];
gdjs.STAGE8_95INTROCode.GDStageScoreTextObjects2= [];
gdjs.STAGE8_95INTROCode.GDhadalObjects1= [];
gdjs.STAGE8_95INTROCode.GDhadalObjects2= [];
gdjs.STAGE8_95INTROCode.GDstartgameObjects1= [];
gdjs.STAGE8_95INTROCode.GDstartgameObjects2= [];
gdjs.STAGE8_95INTROCode.GDmenubuttonObjects1= [];
gdjs.STAGE8_95INTROCode.GDmenubuttonObjects2= [];
gdjs.STAGE8_95INTROCode.GDback2menuObjects1= [];
gdjs.STAGE8_95INTROCode.GDback2menuObjects2= [];
gdjs.STAGE8_95INTROCode.GDmenubannerObjects1= [];
gdjs.STAGE8_95INTROCode.GDmenubannerObjects2= [];


gdjs.STAGE8_95INTROCode.asyncCallback28553820 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.STAGE8_95INTROCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("stage8over"), gdjs.STAGE8_95INTROCode.GDstage8overObjects2);

{for(var i = 0, len = gdjs.STAGE8_95INTROCode.GDstage8overObjects2.length ;i < len;++i) {
    gdjs.STAGE8_95INTROCode.GDstage8overObjects2[i].getBehavior("Tween").addObjectScaleTween3("small", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1, false, false);
}
}
gdjs.STAGE8_95INTROCode.localVariables.length = 0;
}
gdjs.STAGE8_95INTROCode.idToCallbackMap.set(28553820, gdjs.STAGE8_95INTROCode.asyncCallback28553820);
gdjs.STAGE8_95INTROCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.STAGE8_95INTROCode.localVariables);
for (const obj of gdjs.STAGE8_95INTROCode.GDstage8overObjects1) asyncObjectsList.addObject("stage8over", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.STAGE8_95INTROCode.asyncCallback28553820(runtimeScene, asyncObjectsList)), 28553820, asyncObjectsList);
}
}

}


};gdjs.STAGE8_95INTROCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.STAGE8_95INTROCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.STAGE8_95INTROCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "STAGE8", false);
}
}

}


};gdjs.STAGE8_95INTROCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("stage8over"), gdjs.STAGE8_95INTROCode.GDstage8overObjects1);
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "STAGE8");
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "background", null);
}
{for(var i = 0, len = gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length ;i < len;++i) {
    gdjs.STAGE8_95INTROCode.GDstage8overObjects1[i].getBehavior("Scale").setScale(300);
}
}

{ //Subevents
gdjs.STAGE8_95INTROCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("stage8over"), gdjs.STAGE8_95INTROCode.GDstage8overObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8_95INTROCode.GDstage8overObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8_95INTROCode.GDstage8overObjects1[k] = gdjs.STAGE8_95INTROCode.GDstage8overObjects1[i];
        ++k;
    }
}
gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28552612);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0, 0, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("stage8over"), gdjs.STAGE8_95INTROCode.GDstage8overObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length;i<l;++i) {
    if ( gdjs.STAGE8_95INTROCode.GDstage8overObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.STAGE8_95INTROCode.GDstage8overObjects1[k] = gdjs.STAGE8_95INTROCode.GDstage8overObjects1[i];
        ++k;
    }
}
gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.STAGE8_95INTROCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.STAGE8_95INTROCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.STAGE8_95INTROCode.GDstage8backObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstage8backObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstage8overObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgroundObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgroundObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDoverlayObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDoverlayObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDwhiteflashObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDwhiteflashObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDmenashObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDmenashObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDstage1backObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstage1backObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq1Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq1Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq2Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq2Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq3Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq3Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDD9Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDD9Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDStageTimerTextObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDStageTimerTextObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgdayObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgdayObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDscoreclockObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDscoreclockObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDStageScoreTextObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDStageScoreTextObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDhadalObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDhadalObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDstartgameObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstartgameObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubuttonObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubuttonObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDback2menuObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDback2menuObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubannerObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubannerObjects2.length = 0;

gdjs.STAGE8_95INTROCode.eventsList3(runtimeScene);
gdjs.STAGE8_95INTROCode.GDstage8backObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstage8backObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDstage8overObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstage8overObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgroundObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgroundObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDoverlayObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDoverlayObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDwhiteflashObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDwhiteflashObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDmenashObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDmenashObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDstage1backObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstage1backObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq1Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq1Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq2Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq2Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq3Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDDisq3Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDD9Objects1.length = 0;
gdjs.STAGE8_95INTROCode.GDD9Objects2.length = 0;
gdjs.STAGE8_95INTROCode.GDStageTimerTextObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDStageTimerTextObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgdayObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDbackgdayObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDscoreclockObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDscoreclockObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDStageScoreTextObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDStageScoreTextObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDhadalObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDhadalObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDstartgameObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDstartgameObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubuttonObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubuttonObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDback2menuObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDback2menuObjects2.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubannerObjects1.length = 0;
gdjs.STAGE8_95INTROCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['STAGE8_95INTROCode'] = gdjs.STAGE8_95INTROCode;
