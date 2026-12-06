gdjs.stage9_95introCode = {};
gdjs.stage9_95introCode.localVariables = [];
gdjs.stage9_95introCode.idToCallbackMap = new Map();
gdjs.stage9_95introCode.GDstage9intbackObjects1= [];
gdjs.stage9_95introCode.GDstage9intbackObjects2= [];
gdjs.stage9_95introCode.GDstage9intoverObjects1= [];
gdjs.stage9_95introCode.GDstage9intoverObjects2= [];
gdjs.stage9_95introCode.GDbackgroundObjects1= [];
gdjs.stage9_95introCode.GDbackgroundObjects2= [];
gdjs.stage9_95introCode.GDoverlayObjects1= [];
gdjs.stage9_95introCode.GDoverlayObjects2= [];
gdjs.stage9_95introCode.GDwhiteflashObjects1= [];
gdjs.stage9_95introCode.GDwhiteflashObjects2= [];
gdjs.stage9_95introCode.GDmenashObjects1= [];
gdjs.stage9_95introCode.GDmenashObjects2= [];
gdjs.stage9_95introCode.GDstage1backObjects1= [];
gdjs.stage9_95introCode.GDstage1backObjects2= [];
gdjs.stage9_95introCode.GDDisq1Objects1= [];
gdjs.stage9_95introCode.GDDisq1Objects2= [];
gdjs.stage9_95introCode.GDDisq2Objects1= [];
gdjs.stage9_95introCode.GDDisq2Objects2= [];
gdjs.stage9_95introCode.GDDisq3Objects1= [];
gdjs.stage9_95introCode.GDDisq3Objects2= [];
gdjs.stage9_95introCode.GDD9Objects1= [];
gdjs.stage9_95introCode.GDD9Objects2= [];
gdjs.stage9_95introCode.GDStageTimerTextObjects1= [];
gdjs.stage9_95introCode.GDStageTimerTextObjects2= [];
gdjs.stage9_95introCode.GDbackgdayObjects1= [];
gdjs.stage9_95introCode.GDbackgdayObjects2= [];
gdjs.stage9_95introCode.GDscoreclockObjects1= [];
gdjs.stage9_95introCode.GDscoreclockObjects2= [];
gdjs.stage9_95introCode.GDStageScoreTextObjects1= [];
gdjs.stage9_95introCode.GDStageScoreTextObjects2= [];
gdjs.stage9_95introCode.GDhadalObjects1= [];
gdjs.stage9_95introCode.GDhadalObjects2= [];
gdjs.stage9_95introCode.GDstartgameObjects1= [];
gdjs.stage9_95introCode.GDstartgameObjects2= [];
gdjs.stage9_95introCode.GDmenubuttonObjects1= [];
gdjs.stage9_95introCode.GDmenubuttonObjects2= [];
gdjs.stage9_95introCode.GDback2menuObjects1= [];
gdjs.stage9_95introCode.GDback2menuObjects2= [];
gdjs.stage9_95introCode.GDmenubannerObjects1= [];
gdjs.stage9_95introCode.GDmenubannerObjects2= [];


gdjs.stage9_95introCode.asyncCallback28466556 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.stage9_95introCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("stage9intover"), gdjs.stage9_95introCode.GDstage9intoverObjects2);

{for(var i = 0, len = gdjs.stage9_95introCode.GDstage9intoverObjects2.length ;i < len;++i) {
    gdjs.stage9_95introCode.GDstage9intoverObjects2[i].getBehavior("Tween").addObjectScaleTween3("small", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1, false, false);
}
}
gdjs.stage9_95introCode.localVariables.length = 0;
}
gdjs.stage9_95introCode.idToCallbackMap.set(28466556, gdjs.stage9_95introCode.asyncCallback28466556);
gdjs.stage9_95introCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.stage9_95introCode.localVariables);
for (const obj of gdjs.stage9_95introCode.GDstage9intoverObjects1) asyncObjectsList.addObject("stage9intover", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.stage9_95introCode.asyncCallback28466556(runtimeScene, asyncObjectsList)), 28466556, asyncObjectsList);
}
}

}


};gdjs.stage9_95introCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.stage9_95introCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.stage9_95introCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage9_clicker", false);
}
}

}


};gdjs.stage9_95introCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("stage9intover"), gdjs.stage9_95introCode.GDstage9intoverObjects1);
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "stage9_clicker");
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "background", null);
}
{for(var i = 0, len = gdjs.stage9_95introCode.GDstage9intoverObjects1.length ;i < len;++i) {
    gdjs.stage9_95introCode.GDstage9intoverObjects1[i].getBehavior("Scale").setScale(300);
}
}

{ //Subevents
gdjs.stage9_95introCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("stage9intover"), gdjs.stage9_95introCode.GDstage9intoverObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage9_95introCode.GDstage9intoverObjects1.length;i<l;++i) {
    if ( gdjs.stage9_95introCode.GDstage9intoverObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.stage9_95introCode.GDstage9intoverObjects1[k] = gdjs.stage9_95introCode.GDstage9intoverObjects1[i];
        ++k;
    }
}
gdjs.stage9_95introCode.GDstage9intoverObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28464188);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0, 0, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("stage9intover"), gdjs.stage9_95introCode.GDstage9intoverObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage9_95introCode.GDstage9intoverObjects1.length;i<l;++i) {
    if ( gdjs.stage9_95introCode.GDstage9intoverObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.stage9_95introCode.GDstage9intoverObjects1[k] = gdjs.stage9_95introCode.GDstage9intoverObjects1[i];
        ++k;
    }
}
gdjs.stage9_95introCode.GDstage9intoverObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage9_95introCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.stage9_95introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.stage9_95introCode.GDstage9intbackObjects1.length = 0;
gdjs.stage9_95introCode.GDstage9intbackObjects2.length = 0;
gdjs.stage9_95introCode.GDstage9intoverObjects1.length = 0;
gdjs.stage9_95introCode.GDstage9intoverObjects2.length = 0;
gdjs.stage9_95introCode.GDbackgroundObjects1.length = 0;
gdjs.stage9_95introCode.GDbackgroundObjects2.length = 0;
gdjs.stage9_95introCode.GDoverlayObjects1.length = 0;
gdjs.stage9_95introCode.GDoverlayObjects2.length = 0;
gdjs.stage9_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.stage9_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.stage9_95introCode.GDmenashObjects1.length = 0;
gdjs.stage9_95introCode.GDmenashObjects2.length = 0;
gdjs.stage9_95introCode.GDstage1backObjects1.length = 0;
gdjs.stage9_95introCode.GDstage1backObjects2.length = 0;
gdjs.stage9_95introCode.GDDisq1Objects1.length = 0;
gdjs.stage9_95introCode.GDDisq1Objects2.length = 0;
gdjs.stage9_95introCode.GDDisq2Objects1.length = 0;
gdjs.stage9_95introCode.GDDisq2Objects2.length = 0;
gdjs.stage9_95introCode.GDDisq3Objects1.length = 0;
gdjs.stage9_95introCode.GDDisq3Objects2.length = 0;
gdjs.stage9_95introCode.GDD9Objects1.length = 0;
gdjs.stage9_95introCode.GDD9Objects2.length = 0;
gdjs.stage9_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage9_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage9_95introCode.GDbackgdayObjects1.length = 0;
gdjs.stage9_95introCode.GDbackgdayObjects2.length = 0;
gdjs.stage9_95introCode.GDscoreclockObjects1.length = 0;
gdjs.stage9_95introCode.GDscoreclockObjects2.length = 0;
gdjs.stage9_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage9_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage9_95introCode.GDhadalObjects1.length = 0;
gdjs.stage9_95introCode.GDhadalObjects2.length = 0;
gdjs.stage9_95introCode.GDstartgameObjects1.length = 0;
gdjs.stage9_95introCode.GDstartgameObjects2.length = 0;
gdjs.stage9_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.stage9_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.stage9_95introCode.GDback2menuObjects1.length = 0;
gdjs.stage9_95introCode.GDback2menuObjects2.length = 0;
gdjs.stage9_95introCode.GDmenubannerObjects1.length = 0;
gdjs.stage9_95introCode.GDmenubannerObjects2.length = 0;

gdjs.stage9_95introCode.eventsList3(runtimeScene);
gdjs.stage9_95introCode.GDstage9intbackObjects1.length = 0;
gdjs.stage9_95introCode.GDstage9intbackObjects2.length = 0;
gdjs.stage9_95introCode.GDstage9intoverObjects1.length = 0;
gdjs.stage9_95introCode.GDstage9intoverObjects2.length = 0;
gdjs.stage9_95introCode.GDbackgroundObjects1.length = 0;
gdjs.stage9_95introCode.GDbackgroundObjects2.length = 0;
gdjs.stage9_95introCode.GDoverlayObjects1.length = 0;
gdjs.stage9_95introCode.GDoverlayObjects2.length = 0;
gdjs.stage9_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.stage9_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.stage9_95introCode.GDmenashObjects1.length = 0;
gdjs.stage9_95introCode.GDmenashObjects2.length = 0;
gdjs.stage9_95introCode.GDstage1backObjects1.length = 0;
gdjs.stage9_95introCode.GDstage1backObjects2.length = 0;
gdjs.stage9_95introCode.GDDisq1Objects1.length = 0;
gdjs.stage9_95introCode.GDDisq1Objects2.length = 0;
gdjs.stage9_95introCode.GDDisq2Objects1.length = 0;
gdjs.stage9_95introCode.GDDisq2Objects2.length = 0;
gdjs.stage9_95introCode.GDDisq3Objects1.length = 0;
gdjs.stage9_95introCode.GDDisq3Objects2.length = 0;
gdjs.stage9_95introCode.GDD9Objects1.length = 0;
gdjs.stage9_95introCode.GDD9Objects2.length = 0;
gdjs.stage9_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.stage9_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.stage9_95introCode.GDbackgdayObjects1.length = 0;
gdjs.stage9_95introCode.GDbackgdayObjects2.length = 0;
gdjs.stage9_95introCode.GDscoreclockObjects1.length = 0;
gdjs.stage9_95introCode.GDscoreclockObjects2.length = 0;
gdjs.stage9_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.stage9_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.stage9_95introCode.GDhadalObjects1.length = 0;
gdjs.stage9_95introCode.GDhadalObjects2.length = 0;
gdjs.stage9_95introCode.GDstartgameObjects1.length = 0;
gdjs.stage9_95introCode.GDstartgameObjects2.length = 0;
gdjs.stage9_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.stage9_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.stage9_95introCode.GDback2menuObjects1.length = 0;
gdjs.stage9_95introCode.GDback2menuObjects2.length = 0;
gdjs.stage9_95introCode.GDmenubannerObjects1.length = 0;
gdjs.stage9_95introCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['stage9_95introCode'] = gdjs.stage9_95introCode;
