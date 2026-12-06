gdjs.settingsCode = {};
gdjs.settingsCode.localVariables = [];
gdjs.settingsCode.idToCallbackMap = new Map();
gdjs.settingsCode.GDwhatsetObjects1= [];
gdjs.settingsCode.GDwhatsetObjects2= [];
gdjs.settingsCode.GDbackgroundObjects1= [];
gdjs.settingsCode.GDbackgroundObjects2= [];
gdjs.settingsCode.GDoverlayObjects1= [];
gdjs.settingsCode.GDoverlayObjects2= [];
gdjs.settingsCode.GDwhiteflashObjects1= [];
gdjs.settingsCode.GDwhiteflashObjects2= [];
gdjs.settingsCode.GDmenashObjects1= [];
gdjs.settingsCode.GDmenashObjects2= [];
gdjs.settingsCode.GDstage1backObjects1= [];
gdjs.settingsCode.GDstage1backObjects2= [];
gdjs.settingsCode.GDDisq1Objects1= [];
gdjs.settingsCode.GDDisq1Objects2= [];
gdjs.settingsCode.GDDisq2Objects1= [];
gdjs.settingsCode.GDDisq2Objects2= [];
gdjs.settingsCode.GDDisq3Objects1= [];
gdjs.settingsCode.GDDisq3Objects2= [];
gdjs.settingsCode.GDD9Objects1= [];
gdjs.settingsCode.GDD9Objects2= [];
gdjs.settingsCode.GDStageTimerTextObjects1= [];
gdjs.settingsCode.GDStageTimerTextObjects2= [];
gdjs.settingsCode.GDbackgdayObjects1= [];
gdjs.settingsCode.GDbackgdayObjects2= [];
gdjs.settingsCode.GDscoreclockObjects1= [];
gdjs.settingsCode.GDscoreclockObjects2= [];
gdjs.settingsCode.GDStageScoreTextObjects1= [];
gdjs.settingsCode.GDStageScoreTextObjects2= [];
gdjs.settingsCode.GDhadalObjects1= [];
gdjs.settingsCode.GDhadalObjects2= [];
gdjs.settingsCode.GDstartgameObjects1= [];
gdjs.settingsCode.GDstartgameObjects2= [];
gdjs.settingsCode.GDmenubuttonObjects1= [];
gdjs.settingsCode.GDmenubuttonObjects2= [];
gdjs.settingsCode.GDback2menuObjects1= [];
gdjs.settingsCode.GDback2menuObjects2= [];
gdjs.settingsCode.GDmenubannerObjects1= [];
gdjs.settingsCode.GDmenubannerObjects2= [];


gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.settingsCode.GDmenubuttonObjects1});
gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.settingsCode.GDmenubuttonObjects1});
gdjs.settingsCode.eventsList0 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.settingsCode.GDmenubuttonObjects1);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.settingsCode.GDmenubuttonObjects1 */
{for(var i = 0, len = gdjs.settingsCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.settingsCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.settingsCode.GDmenubuttonObjects1);
{for(var i = 0, len = gdjs.settingsCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.settingsCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.settingsCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.settingsCode.GDmenubuttonObjects1.length;i<l;++i) {
    if ( gdjs.settingsCode.GDmenubuttonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.settingsCode.GDmenubuttonObjects1[k] = gdjs.settingsCode.GDmenubuttonObjects1[i];
        ++k;
    }
}
gdjs.settingsCode.GDmenubuttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.settingsCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.settingsCode.GDmenubuttonObjects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, (gdjs.RuntimeObject.getVariableString(((gdjs.settingsCode.GDmenubuttonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.settingsCode.GDmenubuttonObjects1[0].getVariables()).getFromIndex(0))), false);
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

gdjs.settingsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.settingsCode.GDwhatsetObjects1.length = 0;
gdjs.settingsCode.GDwhatsetObjects2.length = 0;
gdjs.settingsCode.GDbackgroundObjects1.length = 0;
gdjs.settingsCode.GDbackgroundObjects2.length = 0;
gdjs.settingsCode.GDoverlayObjects1.length = 0;
gdjs.settingsCode.GDoverlayObjects2.length = 0;
gdjs.settingsCode.GDwhiteflashObjects1.length = 0;
gdjs.settingsCode.GDwhiteflashObjects2.length = 0;
gdjs.settingsCode.GDmenashObjects1.length = 0;
gdjs.settingsCode.GDmenashObjects2.length = 0;
gdjs.settingsCode.GDstage1backObjects1.length = 0;
gdjs.settingsCode.GDstage1backObjects2.length = 0;
gdjs.settingsCode.GDDisq1Objects1.length = 0;
gdjs.settingsCode.GDDisq1Objects2.length = 0;
gdjs.settingsCode.GDDisq2Objects1.length = 0;
gdjs.settingsCode.GDDisq2Objects2.length = 0;
gdjs.settingsCode.GDDisq3Objects1.length = 0;
gdjs.settingsCode.GDDisq3Objects2.length = 0;
gdjs.settingsCode.GDD9Objects1.length = 0;
gdjs.settingsCode.GDD9Objects2.length = 0;
gdjs.settingsCode.GDStageTimerTextObjects1.length = 0;
gdjs.settingsCode.GDStageTimerTextObjects2.length = 0;
gdjs.settingsCode.GDbackgdayObjects1.length = 0;
gdjs.settingsCode.GDbackgdayObjects2.length = 0;
gdjs.settingsCode.GDscoreclockObjects1.length = 0;
gdjs.settingsCode.GDscoreclockObjects2.length = 0;
gdjs.settingsCode.GDStageScoreTextObjects1.length = 0;
gdjs.settingsCode.GDStageScoreTextObjects2.length = 0;
gdjs.settingsCode.GDhadalObjects1.length = 0;
gdjs.settingsCode.GDhadalObjects2.length = 0;
gdjs.settingsCode.GDstartgameObjects1.length = 0;
gdjs.settingsCode.GDstartgameObjects2.length = 0;
gdjs.settingsCode.GDmenubuttonObjects1.length = 0;
gdjs.settingsCode.GDmenubuttonObjects2.length = 0;
gdjs.settingsCode.GDback2menuObjects1.length = 0;
gdjs.settingsCode.GDback2menuObjects2.length = 0;
gdjs.settingsCode.GDmenubannerObjects1.length = 0;
gdjs.settingsCode.GDmenubannerObjects2.length = 0;

gdjs.settingsCode.eventsList0(runtimeScene);
gdjs.settingsCode.GDwhatsetObjects1.length = 0;
gdjs.settingsCode.GDwhatsetObjects2.length = 0;
gdjs.settingsCode.GDbackgroundObjects1.length = 0;
gdjs.settingsCode.GDbackgroundObjects2.length = 0;
gdjs.settingsCode.GDoverlayObjects1.length = 0;
gdjs.settingsCode.GDoverlayObjects2.length = 0;
gdjs.settingsCode.GDwhiteflashObjects1.length = 0;
gdjs.settingsCode.GDwhiteflashObjects2.length = 0;
gdjs.settingsCode.GDmenashObjects1.length = 0;
gdjs.settingsCode.GDmenashObjects2.length = 0;
gdjs.settingsCode.GDstage1backObjects1.length = 0;
gdjs.settingsCode.GDstage1backObjects2.length = 0;
gdjs.settingsCode.GDDisq1Objects1.length = 0;
gdjs.settingsCode.GDDisq1Objects2.length = 0;
gdjs.settingsCode.GDDisq2Objects1.length = 0;
gdjs.settingsCode.GDDisq2Objects2.length = 0;
gdjs.settingsCode.GDDisq3Objects1.length = 0;
gdjs.settingsCode.GDDisq3Objects2.length = 0;
gdjs.settingsCode.GDD9Objects1.length = 0;
gdjs.settingsCode.GDD9Objects2.length = 0;
gdjs.settingsCode.GDStageTimerTextObjects1.length = 0;
gdjs.settingsCode.GDStageTimerTextObjects2.length = 0;
gdjs.settingsCode.GDbackgdayObjects1.length = 0;
gdjs.settingsCode.GDbackgdayObjects2.length = 0;
gdjs.settingsCode.GDscoreclockObjects1.length = 0;
gdjs.settingsCode.GDscoreclockObjects2.length = 0;
gdjs.settingsCode.GDStageScoreTextObjects1.length = 0;
gdjs.settingsCode.GDStageScoreTextObjects2.length = 0;
gdjs.settingsCode.GDhadalObjects1.length = 0;
gdjs.settingsCode.GDhadalObjects2.length = 0;
gdjs.settingsCode.GDstartgameObjects1.length = 0;
gdjs.settingsCode.GDstartgameObjects2.length = 0;
gdjs.settingsCode.GDmenubuttonObjects1.length = 0;
gdjs.settingsCode.GDmenubuttonObjects2.length = 0;
gdjs.settingsCode.GDback2menuObjects1.length = 0;
gdjs.settingsCode.GDback2menuObjects2.length = 0;
gdjs.settingsCode.GDmenubannerObjects1.length = 0;
gdjs.settingsCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['settingsCode'] = gdjs.settingsCode;
