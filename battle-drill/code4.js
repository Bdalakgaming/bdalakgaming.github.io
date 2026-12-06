gdjs.Drone_95introCode = {};
gdjs.Drone_95introCode.localVariables = [];
gdjs.Drone_95introCode.idToCallbackMap = new Map();
gdjs.Drone_95introCode.GDdronebgObjects1= [];
gdjs.Drone_95introCode.GDdronebgObjects2= [];
gdjs.Drone_95introCode.GDdroneoverObjects1= [];
gdjs.Drone_95introCode.GDdroneoverObjects2= [];
gdjs.Drone_95introCode.GDbackgroundObjects1= [];
gdjs.Drone_95introCode.GDbackgroundObjects2= [];
gdjs.Drone_95introCode.GDoverlayObjects1= [];
gdjs.Drone_95introCode.GDoverlayObjects2= [];
gdjs.Drone_95introCode.GDwhiteflashObjects1= [];
gdjs.Drone_95introCode.GDwhiteflashObjects2= [];
gdjs.Drone_95introCode.GDmenashObjects1= [];
gdjs.Drone_95introCode.GDmenashObjects2= [];
gdjs.Drone_95introCode.GDstage1backObjects1= [];
gdjs.Drone_95introCode.GDstage1backObjects2= [];
gdjs.Drone_95introCode.GDDisq1Objects1= [];
gdjs.Drone_95introCode.GDDisq1Objects2= [];
gdjs.Drone_95introCode.GDDisq2Objects1= [];
gdjs.Drone_95introCode.GDDisq2Objects2= [];
gdjs.Drone_95introCode.GDDisq3Objects1= [];
gdjs.Drone_95introCode.GDDisq3Objects2= [];
gdjs.Drone_95introCode.GDD9Objects1= [];
gdjs.Drone_95introCode.GDD9Objects2= [];
gdjs.Drone_95introCode.GDStageTimerTextObjects1= [];
gdjs.Drone_95introCode.GDStageTimerTextObjects2= [];
gdjs.Drone_95introCode.GDbackgdayObjects1= [];
gdjs.Drone_95introCode.GDbackgdayObjects2= [];
gdjs.Drone_95introCode.GDscoreclockObjects1= [];
gdjs.Drone_95introCode.GDscoreclockObjects2= [];
gdjs.Drone_95introCode.GDStageScoreTextObjects1= [];
gdjs.Drone_95introCode.GDStageScoreTextObjects2= [];
gdjs.Drone_95introCode.GDhadalObjects1= [];
gdjs.Drone_95introCode.GDhadalObjects2= [];
gdjs.Drone_95introCode.GDstartgameObjects1= [];
gdjs.Drone_95introCode.GDstartgameObjects2= [];
gdjs.Drone_95introCode.GDmenubuttonObjects1= [];
gdjs.Drone_95introCode.GDmenubuttonObjects2= [];
gdjs.Drone_95introCode.GDback2menuObjects1= [];
gdjs.Drone_95introCode.GDback2menuObjects2= [];
gdjs.Drone_95introCode.GDmenubannerObjects1= [];
gdjs.Drone_95introCode.GDmenubannerObjects2= [];


gdjs.Drone_95introCode.asyncCallback28319884 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Drone_95introCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("droneover"), gdjs.Drone_95introCode.GDdroneoverObjects2);

{for(var i = 0, len = gdjs.Drone_95introCode.GDdroneoverObjects2.length ;i < len;++i) {
    gdjs.Drone_95introCode.GDdroneoverObjects2[i].getBehavior("Tween").addObjectScaleTween3("small", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1, false, false);
}
}
gdjs.Drone_95introCode.localVariables.length = 0;
}
gdjs.Drone_95introCode.idToCallbackMap.set(28319884, gdjs.Drone_95introCode.asyncCallback28319884);
gdjs.Drone_95introCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Drone_95introCode.localVariables);
for (const obj of gdjs.Drone_95introCode.GDdroneoverObjects1) asyncObjectsList.addObject("droneover", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Drone_95introCode.asyncCallback28319884(runtimeScene, asyncObjectsList)), 28319884, asyncObjectsList);
}
}

}


};gdjs.Drone_95introCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.Drone_95introCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.Drone_95introCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "DroneDodge", false);
}
}

}


};gdjs.Drone_95introCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("droneover"), gdjs.Drone_95introCode.GDdroneoverObjects1);
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "background", null);
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "DroneDodge");
}
{for(var i = 0, len = gdjs.Drone_95introCode.GDdroneoverObjects1.length ;i < len;++i) {
    gdjs.Drone_95introCode.GDdroneoverObjects1[i].getBehavior("Scale").setScale(300);
}
}

{ //Subevents
gdjs.Drone_95introCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("droneover"), gdjs.Drone_95introCode.GDdroneoverObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Drone_95introCode.GDdroneoverObjects1.length;i<l;++i) {
    if ( gdjs.Drone_95introCode.GDdroneoverObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.Drone_95introCode.GDdroneoverObjects1[k] = gdjs.Drone_95introCode.GDdroneoverObjects1[i];
        ++k;
    }
}
gdjs.Drone_95introCode.GDdroneoverObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28321596);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 0, 0, null);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("droneover"), gdjs.Drone_95introCode.GDdroneoverObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Drone_95introCode.GDdroneoverObjects1.length;i<l;++i) {
    if ( gdjs.Drone_95introCode.GDdroneoverObjects1[i].getBehavior("Tween").hasFinished("small") ) {
        isConditionTrue_0 = true;
        gdjs.Drone_95introCode.GDdroneoverObjects1[k] = gdjs.Drone_95introCode.GDdroneoverObjects1[i];
        ++k;
    }
}
gdjs.Drone_95introCode.GDdroneoverObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Drone_95introCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.Drone_95introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Drone_95introCode.GDdronebgObjects1.length = 0;
gdjs.Drone_95introCode.GDdronebgObjects2.length = 0;
gdjs.Drone_95introCode.GDdroneoverObjects1.length = 0;
gdjs.Drone_95introCode.GDdroneoverObjects2.length = 0;
gdjs.Drone_95introCode.GDbackgroundObjects1.length = 0;
gdjs.Drone_95introCode.GDbackgroundObjects2.length = 0;
gdjs.Drone_95introCode.GDoverlayObjects1.length = 0;
gdjs.Drone_95introCode.GDoverlayObjects2.length = 0;
gdjs.Drone_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.Drone_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.Drone_95introCode.GDmenashObjects1.length = 0;
gdjs.Drone_95introCode.GDmenashObjects2.length = 0;
gdjs.Drone_95introCode.GDstage1backObjects1.length = 0;
gdjs.Drone_95introCode.GDstage1backObjects2.length = 0;
gdjs.Drone_95introCode.GDDisq1Objects1.length = 0;
gdjs.Drone_95introCode.GDDisq1Objects2.length = 0;
gdjs.Drone_95introCode.GDDisq2Objects1.length = 0;
gdjs.Drone_95introCode.GDDisq2Objects2.length = 0;
gdjs.Drone_95introCode.GDDisq3Objects1.length = 0;
gdjs.Drone_95introCode.GDDisq3Objects2.length = 0;
gdjs.Drone_95introCode.GDD9Objects1.length = 0;
gdjs.Drone_95introCode.GDD9Objects2.length = 0;
gdjs.Drone_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.Drone_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.Drone_95introCode.GDbackgdayObjects1.length = 0;
gdjs.Drone_95introCode.GDbackgdayObjects2.length = 0;
gdjs.Drone_95introCode.GDscoreclockObjects1.length = 0;
gdjs.Drone_95introCode.GDscoreclockObjects2.length = 0;
gdjs.Drone_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.Drone_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.Drone_95introCode.GDhadalObjects1.length = 0;
gdjs.Drone_95introCode.GDhadalObjects2.length = 0;
gdjs.Drone_95introCode.GDstartgameObjects1.length = 0;
gdjs.Drone_95introCode.GDstartgameObjects2.length = 0;
gdjs.Drone_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.Drone_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.Drone_95introCode.GDback2menuObjects1.length = 0;
gdjs.Drone_95introCode.GDback2menuObjects2.length = 0;
gdjs.Drone_95introCode.GDmenubannerObjects1.length = 0;
gdjs.Drone_95introCode.GDmenubannerObjects2.length = 0;

gdjs.Drone_95introCode.eventsList3(runtimeScene);
gdjs.Drone_95introCode.GDdronebgObjects1.length = 0;
gdjs.Drone_95introCode.GDdronebgObjects2.length = 0;
gdjs.Drone_95introCode.GDdroneoverObjects1.length = 0;
gdjs.Drone_95introCode.GDdroneoverObjects2.length = 0;
gdjs.Drone_95introCode.GDbackgroundObjects1.length = 0;
gdjs.Drone_95introCode.GDbackgroundObjects2.length = 0;
gdjs.Drone_95introCode.GDoverlayObjects1.length = 0;
gdjs.Drone_95introCode.GDoverlayObjects2.length = 0;
gdjs.Drone_95introCode.GDwhiteflashObjects1.length = 0;
gdjs.Drone_95introCode.GDwhiteflashObjects2.length = 0;
gdjs.Drone_95introCode.GDmenashObjects1.length = 0;
gdjs.Drone_95introCode.GDmenashObjects2.length = 0;
gdjs.Drone_95introCode.GDstage1backObjects1.length = 0;
gdjs.Drone_95introCode.GDstage1backObjects2.length = 0;
gdjs.Drone_95introCode.GDDisq1Objects1.length = 0;
gdjs.Drone_95introCode.GDDisq1Objects2.length = 0;
gdjs.Drone_95introCode.GDDisq2Objects1.length = 0;
gdjs.Drone_95introCode.GDDisq2Objects2.length = 0;
gdjs.Drone_95introCode.GDDisq3Objects1.length = 0;
gdjs.Drone_95introCode.GDDisq3Objects2.length = 0;
gdjs.Drone_95introCode.GDD9Objects1.length = 0;
gdjs.Drone_95introCode.GDD9Objects2.length = 0;
gdjs.Drone_95introCode.GDStageTimerTextObjects1.length = 0;
gdjs.Drone_95introCode.GDStageTimerTextObjects2.length = 0;
gdjs.Drone_95introCode.GDbackgdayObjects1.length = 0;
gdjs.Drone_95introCode.GDbackgdayObjects2.length = 0;
gdjs.Drone_95introCode.GDscoreclockObjects1.length = 0;
gdjs.Drone_95introCode.GDscoreclockObjects2.length = 0;
gdjs.Drone_95introCode.GDStageScoreTextObjects1.length = 0;
gdjs.Drone_95introCode.GDStageScoreTextObjects2.length = 0;
gdjs.Drone_95introCode.GDhadalObjects1.length = 0;
gdjs.Drone_95introCode.GDhadalObjects2.length = 0;
gdjs.Drone_95introCode.GDstartgameObjects1.length = 0;
gdjs.Drone_95introCode.GDstartgameObjects2.length = 0;
gdjs.Drone_95introCode.GDmenubuttonObjects1.length = 0;
gdjs.Drone_95introCode.GDmenubuttonObjects2.length = 0;
gdjs.Drone_95introCode.GDback2menuObjects1.length = 0;
gdjs.Drone_95introCode.GDback2menuObjects2.length = 0;
gdjs.Drone_95introCode.GDmenubannerObjects1.length = 0;
gdjs.Drone_95introCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['Drone_95introCode'] = gdjs.Drone_95introCode;
