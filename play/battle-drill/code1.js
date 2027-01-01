gdjs.mainmenuCode = {};
gdjs.mainmenuCode.localVariables = [];
gdjs.mainmenuCode.idToCallbackMap = new Map();
gdjs.mainmenuCode.GDsettingsObjects1= [];
gdjs.mainmenuCode.GDsettingsObjects2= [];
gdjs.mainmenuCode.GDrecordsObjects1= [];
gdjs.mainmenuCode.GDrecordsObjects2= [];
gdjs.mainmenuCode.GDadmatayObjects1= [];
gdjs.mainmenuCode.GDadmatayObjects2= [];
gdjs.mainmenuCode.GDfromtheObjects1= [];
gdjs.mainmenuCode.GDfromtheObjects2= [];
gdjs.mainmenuCode.GDlevel_9595selectObjects1= [];
gdjs.mainmenuCode.GDlevel_9595selectObjects2= [];
gdjs.mainmenuCode.GDbackgroundObjects1= [];
gdjs.mainmenuCode.GDbackgroundObjects2= [];
gdjs.mainmenuCode.GDoverlayObjects1= [];
gdjs.mainmenuCode.GDoverlayObjects2= [];
gdjs.mainmenuCode.GDwhiteflashObjects1= [];
gdjs.mainmenuCode.GDwhiteflashObjects2= [];
gdjs.mainmenuCode.GDmenashObjects1= [];
gdjs.mainmenuCode.GDmenashObjects2= [];
gdjs.mainmenuCode.GDstage1backObjects1= [];
gdjs.mainmenuCode.GDstage1backObjects2= [];
gdjs.mainmenuCode.GDDisq1Objects1= [];
gdjs.mainmenuCode.GDDisq1Objects2= [];
gdjs.mainmenuCode.GDDisq2Objects1= [];
gdjs.mainmenuCode.GDDisq2Objects2= [];
gdjs.mainmenuCode.GDDisq3Objects1= [];
gdjs.mainmenuCode.GDDisq3Objects2= [];
gdjs.mainmenuCode.GDD9Objects1= [];
gdjs.mainmenuCode.GDD9Objects2= [];
gdjs.mainmenuCode.GDStageTimerTextObjects1= [];
gdjs.mainmenuCode.GDStageTimerTextObjects2= [];
gdjs.mainmenuCode.GDbackgdayObjects1= [];
gdjs.mainmenuCode.GDbackgdayObjects2= [];
gdjs.mainmenuCode.GDscoreclockObjects1= [];
gdjs.mainmenuCode.GDscoreclockObjects2= [];
gdjs.mainmenuCode.GDStageScoreTextObjects1= [];
gdjs.mainmenuCode.GDStageScoreTextObjects2= [];
gdjs.mainmenuCode.GDhadalObjects1= [];
gdjs.mainmenuCode.GDhadalObjects2= [];
gdjs.mainmenuCode.GDstartgameObjects1= [];
gdjs.mainmenuCode.GDstartgameObjects2= [];
gdjs.mainmenuCode.GDmenubuttonObjects1= [];
gdjs.mainmenuCode.GDmenubuttonObjects2= [];
gdjs.mainmenuCode.GDback2menuObjects1= [];
gdjs.mainmenuCode.GDback2menuObjects2= [];
gdjs.mainmenuCode.GDmenubannerObjects1= [];
gdjs.mainmenuCode.GDmenubannerObjects2= [];


gdjs.mainmenuCode.mapOfGDgdjs_9546mainmenuCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.mainmenuCode.GDmenubuttonObjects1});
gdjs.mainmenuCode.mapOfGDgdjs_9546mainmenuCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.mainmenuCode.GDmenubuttonObjects1});
gdjs.mainmenuCode.mapOfGDgdjs_9546mainmenuCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.mainmenuCode.GDmenubuttonObjects1});
gdjs.mainmenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("menash"), gdjs.mainmenuCode.GDmenashObjects1);
{for(var i = 0, len = gdjs.mainmenuCode.GDmenashObjects1.length ;i < len;++i) {
    gdjs.mainmenuCode.GDmenashObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, 540, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.mainmenuCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.mainmenuCode.mapOfGDgdjs_9546mainmenuCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.mainmenuCode.GDmenubuttonObjects1 */
{for(var i = 0, len = gdjs.mainmenuCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.mainmenuCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.mainmenuCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.mainmenuCode.mapOfGDgdjs_9546mainmenuCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.mainmenuCode.GDmenubuttonObjects1 */
{for(var i = 0, len = gdjs.mainmenuCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.mainmenuCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.mainmenuCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.mainmenuCode.mapOfGDgdjs_9546mainmenuCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.mainmenuCode.GDmenubuttonObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(1).setBoolean(false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, ((gdjs.mainmenuCode.GDmenubuttonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.mainmenuCode.GDmenubuttonObjects1[0].getVariables()).getFromIndex(0).getAsString(), false);
}
{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 1, 0, 4);
}
}

}


};

gdjs.mainmenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.mainmenuCode.GDsettingsObjects1.length = 0;
gdjs.mainmenuCode.GDsettingsObjects2.length = 0;
gdjs.mainmenuCode.GDrecordsObjects1.length = 0;
gdjs.mainmenuCode.GDrecordsObjects2.length = 0;
gdjs.mainmenuCode.GDadmatayObjects1.length = 0;
gdjs.mainmenuCode.GDadmatayObjects2.length = 0;
gdjs.mainmenuCode.GDfromtheObjects1.length = 0;
gdjs.mainmenuCode.GDfromtheObjects2.length = 0;
gdjs.mainmenuCode.GDlevel_9595selectObjects1.length = 0;
gdjs.mainmenuCode.GDlevel_9595selectObjects2.length = 0;
gdjs.mainmenuCode.GDbackgroundObjects1.length = 0;
gdjs.mainmenuCode.GDbackgroundObjects2.length = 0;
gdjs.mainmenuCode.GDoverlayObjects1.length = 0;
gdjs.mainmenuCode.GDoverlayObjects2.length = 0;
gdjs.mainmenuCode.GDwhiteflashObjects1.length = 0;
gdjs.mainmenuCode.GDwhiteflashObjects2.length = 0;
gdjs.mainmenuCode.GDmenashObjects1.length = 0;
gdjs.mainmenuCode.GDmenashObjects2.length = 0;
gdjs.mainmenuCode.GDstage1backObjects1.length = 0;
gdjs.mainmenuCode.GDstage1backObjects2.length = 0;
gdjs.mainmenuCode.GDDisq1Objects1.length = 0;
gdjs.mainmenuCode.GDDisq1Objects2.length = 0;
gdjs.mainmenuCode.GDDisq2Objects1.length = 0;
gdjs.mainmenuCode.GDDisq2Objects2.length = 0;
gdjs.mainmenuCode.GDDisq3Objects1.length = 0;
gdjs.mainmenuCode.GDDisq3Objects2.length = 0;
gdjs.mainmenuCode.GDD9Objects1.length = 0;
gdjs.mainmenuCode.GDD9Objects2.length = 0;
gdjs.mainmenuCode.GDStageTimerTextObjects1.length = 0;
gdjs.mainmenuCode.GDStageTimerTextObjects2.length = 0;
gdjs.mainmenuCode.GDbackgdayObjects1.length = 0;
gdjs.mainmenuCode.GDbackgdayObjects2.length = 0;
gdjs.mainmenuCode.GDscoreclockObjects1.length = 0;
gdjs.mainmenuCode.GDscoreclockObjects2.length = 0;
gdjs.mainmenuCode.GDStageScoreTextObjects1.length = 0;
gdjs.mainmenuCode.GDStageScoreTextObjects2.length = 0;
gdjs.mainmenuCode.GDhadalObjects1.length = 0;
gdjs.mainmenuCode.GDhadalObjects2.length = 0;
gdjs.mainmenuCode.GDstartgameObjects1.length = 0;
gdjs.mainmenuCode.GDstartgameObjects2.length = 0;
gdjs.mainmenuCode.GDmenubuttonObjects1.length = 0;
gdjs.mainmenuCode.GDmenubuttonObjects2.length = 0;
gdjs.mainmenuCode.GDback2menuObjects1.length = 0;
gdjs.mainmenuCode.GDback2menuObjects2.length = 0;
gdjs.mainmenuCode.GDmenubannerObjects1.length = 0;
gdjs.mainmenuCode.GDmenubannerObjects2.length = 0;

gdjs.mainmenuCode.eventsList0(runtimeScene);
gdjs.mainmenuCode.GDsettingsObjects1.length = 0;
gdjs.mainmenuCode.GDsettingsObjects2.length = 0;
gdjs.mainmenuCode.GDrecordsObjects1.length = 0;
gdjs.mainmenuCode.GDrecordsObjects2.length = 0;
gdjs.mainmenuCode.GDadmatayObjects1.length = 0;
gdjs.mainmenuCode.GDadmatayObjects2.length = 0;
gdjs.mainmenuCode.GDfromtheObjects1.length = 0;
gdjs.mainmenuCode.GDfromtheObjects2.length = 0;
gdjs.mainmenuCode.GDlevel_9595selectObjects1.length = 0;
gdjs.mainmenuCode.GDlevel_9595selectObjects2.length = 0;
gdjs.mainmenuCode.GDbackgroundObjects1.length = 0;
gdjs.mainmenuCode.GDbackgroundObjects2.length = 0;
gdjs.mainmenuCode.GDoverlayObjects1.length = 0;
gdjs.mainmenuCode.GDoverlayObjects2.length = 0;
gdjs.mainmenuCode.GDwhiteflashObjects1.length = 0;
gdjs.mainmenuCode.GDwhiteflashObjects2.length = 0;
gdjs.mainmenuCode.GDmenashObjects1.length = 0;
gdjs.mainmenuCode.GDmenashObjects2.length = 0;
gdjs.mainmenuCode.GDstage1backObjects1.length = 0;
gdjs.mainmenuCode.GDstage1backObjects2.length = 0;
gdjs.mainmenuCode.GDDisq1Objects1.length = 0;
gdjs.mainmenuCode.GDDisq1Objects2.length = 0;
gdjs.mainmenuCode.GDDisq2Objects1.length = 0;
gdjs.mainmenuCode.GDDisq2Objects2.length = 0;
gdjs.mainmenuCode.GDDisq3Objects1.length = 0;
gdjs.mainmenuCode.GDDisq3Objects2.length = 0;
gdjs.mainmenuCode.GDD9Objects1.length = 0;
gdjs.mainmenuCode.GDD9Objects2.length = 0;
gdjs.mainmenuCode.GDStageTimerTextObjects1.length = 0;
gdjs.mainmenuCode.GDStageTimerTextObjects2.length = 0;
gdjs.mainmenuCode.GDbackgdayObjects1.length = 0;
gdjs.mainmenuCode.GDbackgdayObjects2.length = 0;
gdjs.mainmenuCode.GDscoreclockObjects1.length = 0;
gdjs.mainmenuCode.GDscoreclockObjects2.length = 0;
gdjs.mainmenuCode.GDStageScoreTextObjects1.length = 0;
gdjs.mainmenuCode.GDStageScoreTextObjects2.length = 0;
gdjs.mainmenuCode.GDhadalObjects1.length = 0;
gdjs.mainmenuCode.GDhadalObjects2.length = 0;
gdjs.mainmenuCode.GDstartgameObjects1.length = 0;
gdjs.mainmenuCode.GDstartgameObjects2.length = 0;
gdjs.mainmenuCode.GDmenubuttonObjects1.length = 0;
gdjs.mainmenuCode.GDmenubuttonObjects2.length = 0;
gdjs.mainmenuCode.GDback2menuObjects1.length = 0;
gdjs.mainmenuCode.GDback2menuObjects2.length = 0;
gdjs.mainmenuCode.GDmenubannerObjects1.length = 0;
gdjs.mainmenuCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['mainmenuCode'] = gdjs.mainmenuCode;
