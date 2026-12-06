gdjs.quiz_95introCode = {};
gdjs.quiz_95introCode.localVariables = [];
gdjs.quiz_95introCode.idToCallbackMap = new Map();
gdjs.quiz_95introCode.GDquizbackObjects1= [];
gdjs.quiz_95introCode.GDquizbackObjects2= [];
gdjs.quiz_95introCode.GDquiztextObjects1= [];
gdjs.quiz_95introCode.GDquiztextObjects2= [];
gdjs.quiz_95introCode.GDbackgroundObjects1= [];
gdjs.quiz_95introCode.GDbackgroundObjects2= [];
gdjs.quiz_95introCode.GDoverlayObjects1= [];
gdjs.quiz_95introCode.GDoverlayObjects2= [];
gdjs.quiz_95introCode.GDwhiteflashObjects1= [];
gdjs.quiz_95introCode.GDwhiteflashObjects2= [];
gdjs.quiz_95introCode.GDmenashObjects1= [];
gdjs.quiz_95introCode.GDmenashObjects2= [];
gdjs.quiz_95introCode.GDstage1backObjects1= [];
gdjs.quiz_95introCode.GDstage1backObjects2= [];
gdjs.quiz_95introCode.GDDisq1Objects1= [];
gdjs.quiz_95introCode.GDDisq1Objects2= [];
gdjs.quiz_95introCode.GDDisq2Objects1= [];
gdjs.quiz_95introCode.GDDisq2Objects2= [];
gdjs.quiz_95introCode.GDDisq3Objects1= [];
gdjs.quiz_95introCode.GDDisq3Objects2= [];
gdjs.quiz_95introCode.GDD9Objects1= [];
gdjs.quiz_95introCode.GDD9Objects2= [];
gdjs.quiz_95introCode.GDStageTimerTextObjects1= [];
gdjs.quiz_95introCode.GDStageTimerTextObjects2= [];
gdjs.quiz_95introCode.GDbackgdayObjects1= [];
gdjs.quiz_95introCode.GDbackgdayObjects2= [];
gdjs.quiz_95introCode.GDscoreclockObjects1= [];
gdjs.quiz_95introCode.GDscoreclockObjects2= [];
gdjs.quiz_95introCode.GDStageScoreTextObjects1= [];
gdjs.quiz_95introCode.GDStageScoreTextObjects2= [];
gdjs.quiz_95introCode.GDhadalObjects1= [];
gdjs.quiz_95introCode.GDhadalObjects2= [];
gdjs.quiz_95introCode.GDstartgameObjects1= [];
gdjs.quiz_95introCode.GDstartgameObjects2= [];
gdjs.quiz_95introCode.GDmenubuttonObjects1= [];
gdjs.quiz_95introCode.GDmenubuttonObjects2= [];
gdjs.quiz_95introCode.GDback2menuObjects1= [];
gdjs.quiz_95introCode.GDback2menuObjects2= [];
gdjs.quiz_95introCode.GDmenubannerObjects1= [];
gdjs.quiz_95introCode.GDmenubannerObjects2= [];


gdjs.quiz_95introCode.asyncCallback29140572 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.quiz_95introCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("quiztext"), gdjs.quiz_95introCode.GDquiztextObjects2);

{for(var i = 0, len = gdjs.quiz_95introCode.GDquiztextObjects2.length ;i < len;++i) {
    gdjs.quiz_95introCode.GDquiztextObjects2[i].getBehavior("Tween").addObjectScaleTween3("small", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1, false, false);
}
}
gdjs.quiz_95introCode.localVariables.length = 0;
}
gdjs.quiz_95introCode.idToCallbackMap.set(29140572, gdjs.quiz_95introCode.asyncCallback29140572);
gdjs.quiz_95introCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.quiz_95introCode.localVariables);
for (const obj of gdjs.quiz_95introCode.GDquiztextObjects1) asyncObjectsList.addObject("quiztext", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.quiz_95introCode.asyncCallback29140572(runtimeScene, asyncObjectsList)), 29140572, asyncObjectsList);
}
}

}


};gdjs.quiz_95introCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.quiz_95introCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.quiz_95introCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "quiz", false);
}
}

}


};gdjs.quiz_95introCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("quiztext"), gdjs.quiz_95introCode.GDquiztextObjects1);
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "quiz");
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "background", null);
}
{for(var i = 0, len = gdjs.quiz_95introCode.GDquiztextObjects1.length ;i < len;++i) {
    gdjs.quiz_95introCode.GDquiztextObjects1[i].getBehavior("Scale").setScale(300);
}
}

{ //Subevents
gdjs.quiz_95introCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("quiztext"), gdjs.quiz_95introCode.GDquiztextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.quiz_95introCode.GDquiztextObjects1.length;i<l;++i) {
    if ( gdjs.quiz_95introCode.GDquiztextObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.quiz_95introCode.GDquiztextObjects1[k] = gdjs.quiz_95introCode.GDquiztextObjects1[i];
        ++k;
    }
}
gdjs.quiz_95introCode.GDquiztextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29136532);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0, 0, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("quiztext"), gdjs.quiz_95introCode.GDquiztextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.quiz_95introCode.GDquiztextObjects1.length;i<l;++i) {
    if ( gdjs.quiz_95introCode.GDquiztextObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.quiz_95introCode.GDquiztextObjects1[k] = gdjs.quiz_95introCode.GDquiztextObjects1[i];
        ++k;
    }
}
gdjs.quiz_95introCode.GDquiztextObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.quiz_95introCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.quiz_95introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.quiz_95introCode.GDquizbackObjects1.length = 0;
gdjs.quiz_95introCode.GDquizbackObjects2.length = 0;
gdjs.quiz_95introCode.GDquiztextObjects1.length = 0;
gdjs.quiz_95introCode.GDquiztextObjects2.length = 0;
gdjs.quiz_95introCode.GDbackgroundObjects1.length = 0;
gdjs.quiz_95introCode.GDbackgroundObjects2.length = 0;
gdjs.quiz_95introCode.GDoverlayObjects1.length = 0;
gdjs.quiz_95introCode.GDoverlayObjects2.length = 0;
gdjs.quiz_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.quiz_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.quiz_95introCode.GDmenashObjects1.length = 0;
gdjs.quiz_95introCode.GDmenashObjects2.length = 0;
gdjs.quiz_95introCode.GDstage1backObjects1.length = 0;
gdjs.quiz_95introCode.GDstage1backObjects2.length = 0;
gdjs.quiz_95introCode.GDDisq1Objects1.length = 0;
gdjs.quiz_95introCode.GDDisq1Objects2.length = 0;
gdjs.quiz_95introCode.GDDisq2Objects1.length = 0;
gdjs.quiz_95introCode.GDDisq2Objects2.length = 0;
gdjs.quiz_95introCode.GDDisq3Objects1.length = 0;
gdjs.quiz_95introCode.GDDisq3Objects2.length = 0;
gdjs.quiz_95introCode.GDD9Objects1.length = 0;
gdjs.quiz_95introCode.GDD9Objects2.length = 0;
gdjs.quiz_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.quiz_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.quiz_95introCode.GDbackgdayObjects1.length = 0;
gdjs.quiz_95introCode.GDbackgdayObjects2.length = 0;
gdjs.quiz_95introCode.GDscoreclockObjects1.length = 0;
gdjs.quiz_95introCode.GDscoreclockObjects2.length = 0;
gdjs.quiz_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.quiz_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.quiz_95introCode.GDhadalObjects1.length = 0;
gdjs.quiz_95introCode.GDhadalObjects2.length = 0;
gdjs.quiz_95introCode.GDstartgameObjects1.length = 0;
gdjs.quiz_95introCode.GDstartgameObjects2.length = 0;
gdjs.quiz_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.quiz_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.quiz_95introCode.GDback2menuObjects1.length = 0;
gdjs.quiz_95introCode.GDback2menuObjects2.length = 0;
gdjs.quiz_95introCode.GDmenubannerObjects1.length = 0;
gdjs.quiz_95introCode.GDmenubannerObjects2.length = 0;

gdjs.quiz_95introCode.eventsList3(runtimeScene);
gdjs.quiz_95introCode.GDquizbackObjects1.length = 0;
gdjs.quiz_95introCode.GDquizbackObjects2.length = 0;
gdjs.quiz_95introCode.GDquiztextObjects1.length = 0;
gdjs.quiz_95introCode.GDquiztextObjects2.length = 0;
gdjs.quiz_95introCode.GDbackgroundObjects1.length = 0;
gdjs.quiz_95introCode.GDbackgroundObjects2.length = 0;
gdjs.quiz_95introCode.GDoverlayObjects1.length = 0;
gdjs.quiz_95introCode.GDoverlayObjects2.length = 0;
gdjs.quiz_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.quiz_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.quiz_95introCode.GDmenashObjects1.length = 0;
gdjs.quiz_95introCode.GDmenashObjects2.length = 0;
gdjs.quiz_95introCode.GDstage1backObjects1.length = 0;
gdjs.quiz_95introCode.GDstage1backObjects2.length = 0;
gdjs.quiz_95introCode.GDDisq1Objects1.length = 0;
gdjs.quiz_95introCode.GDDisq1Objects2.length = 0;
gdjs.quiz_95introCode.GDDisq2Objects1.length = 0;
gdjs.quiz_95introCode.GDDisq2Objects2.length = 0;
gdjs.quiz_95introCode.GDDisq3Objects1.length = 0;
gdjs.quiz_95introCode.GDDisq3Objects2.length = 0;
gdjs.quiz_95introCode.GDD9Objects1.length = 0;
gdjs.quiz_95introCode.GDD9Objects2.length = 0;
gdjs.quiz_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.quiz_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.quiz_95introCode.GDbackgdayObjects1.length = 0;
gdjs.quiz_95introCode.GDbackgdayObjects2.length = 0;
gdjs.quiz_95introCode.GDscoreclockObjects1.length = 0;
gdjs.quiz_95introCode.GDscoreclockObjects2.length = 0;
gdjs.quiz_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.quiz_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.quiz_95introCode.GDhadalObjects1.length = 0;
gdjs.quiz_95introCode.GDhadalObjects2.length = 0;
gdjs.quiz_95introCode.GDstartgameObjects1.length = 0;
gdjs.quiz_95introCode.GDstartgameObjects2.length = 0;
gdjs.quiz_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.quiz_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.quiz_95introCode.GDback2menuObjects1.length = 0;
gdjs.quiz_95introCode.GDback2menuObjects2.length = 0;
gdjs.quiz_95introCode.GDmenubannerObjects1.length = 0;
gdjs.quiz_95introCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['quiz_95introCode'] = gdjs.quiz_95introCode;
