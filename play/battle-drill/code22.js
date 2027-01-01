gdjs.admatayCode = {};
gdjs.admatayCode.localVariables = [];
gdjs.admatayCode.idToCallbackMap = new Map();
gdjs.admatayCode.GDadteaserObjects1= [];
gdjs.admatayCode.GDadteaserObjects2= [];
gdjs.admatayCode.GDbackgroundObjects1= [];
gdjs.admatayCode.GDbackgroundObjects2= [];
gdjs.admatayCode.GDoverlayObjects1= [];
gdjs.admatayCode.GDoverlayObjects2= [];
gdjs.admatayCode.GDwhiteflashObjects1= [];
gdjs.admatayCode.GDwhiteflashObjects2= [];
gdjs.admatayCode.GDmenashObjects1= [];
gdjs.admatayCode.GDmenashObjects2= [];
gdjs.admatayCode.GDstage1backObjects1= [];
gdjs.admatayCode.GDstage1backObjects2= [];
gdjs.admatayCode.GDDisq1Objects1= [];
gdjs.admatayCode.GDDisq1Objects2= [];
gdjs.admatayCode.GDDisq2Objects1= [];
gdjs.admatayCode.GDDisq2Objects2= [];
gdjs.admatayCode.GDDisq3Objects1= [];
gdjs.admatayCode.GDDisq3Objects2= [];
gdjs.admatayCode.GDD9Objects1= [];
gdjs.admatayCode.GDD9Objects2= [];
gdjs.admatayCode.GDStageTimerTextObjects1= [];
gdjs.admatayCode.GDStageTimerTextObjects2= [];
gdjs.admatayCode.GDbackgdayObjects1= [];
gdjs.admatayCode.GDbackgdayObjects2= [];
gdjs.admatayCode.GDscoreclockObjects1= [];
gdjs.admatayCode.GDscoreclockObjects2= [];
gdjs.admatayCode.GDStageScoreTextObjects1= [];
gdjs.admatayCode.GDStageScoreTextObjects2= [];
gdjs.admatayCode.GDhadalObjects1= [];
gdjs.admatayCode.GDhadalObjects2= [];
gdjs.admatayCode.GDstartgameObjects1= [];
gdjs.admatayCode.GDstartgameObjects2= [];
gdjs.admatayCode.GDmenubuttonObjects1= [];
gdjs.admatayCode.GDmenubuttonObjects2= [];
gdjs.admatayCode.GDback2menuObjects1= [];
gdjs.admatayCode.GDback2menuObjects2= [];
gdjs.admatayCode.GDmenubannerObjects1= [];
gdjs.admatayCode.GDmenubannerObjects2= [];


gdjs.admatayCode.mapOfGDgdjs_9546admatayCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.admatayCode.GDmenubuttonObjects1});
gdjs.admatayCode.mapOfGDgdjs_9546admatayCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.admatayCode.GDmenubuttonObjects1});
gdjs.admatayCode.eventsList0 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.admatayCode.GDmenubuttonObjects1);
{for(var i = 0, len = gdjs.admatayCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.admatayCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.admatayCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.admatayCode.mapOfGDgdjs_9546admatayCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.admatayCode.GDmenubuttonObjects1 */
{for(var i = 0, len = gdjs.admatayCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.admatayCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.admatayCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.admatayCode.mapOfGDgdjs_9546admatayCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.admatayCode.GDmenubuttonObjects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, (gdjs.RuntimeObject.getVariableString(((gdjs.admatayCode.GDmenubuttonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.admatayCode.GDmenubuttonObjects1[0].getVariables()).getFromIndex(0))), false);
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

gdjs.admatayCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.admatayCode.GDadteaserObjects1.length = 0;
gdjs.admatayCode.GDadteaserObjects2.length = 0;
gdjs.admatayCode.GDbackgroundObjects1.length = 0;
gdjs.admatayCode.GDbackgroundObjects2.length = 0;
gdjs.admatayCode.GDoverlayObjects1.length = 0;
gdjs.admatayCode.GDoverlayObjects2.length = 0;
gdjs.admatayCode.GDwhiteflashObjects1.length = 0;
gdjs.admatayCode.GDwhiteflashObjects2.length = 0;
gdjs.admatayCode.GDmenashObjects1.length = 0;
gdjs.admatayCode.GDmenashObjects2.length = 0;
gdjs.admatayCode.GDstage1backObjects1.length = 0;
gdjs.admatayCode.GDstage1backObjects2.length = 0;
gdjs.admatayCode.GDDisq1Objects1.length = 0;
gdjs.admatayCode.GDDisq1Objects2.length = 0;
gdjs.admatayCode.GDDisq2Objects1.length = 0;
gdjs.admatayCode.GDDisq2Objects2.length = 0;
gdjs.admatayCode.GDDisq3Objects1.length = 0;
gdjs.admatayCode.GDDisq3Objects2.length = 0;
gdjs.admatayCode.GDD9Objects1.length = 0;
gdjs.admatayCode.GDD9Objects2.length = 0;
gdjs.admatayCode.GDStageTimerTextObjects1.length = 0;
gdjs.admatayCode.GDStageTimerTextObjects2.length = 0;
gdjs.admatayCode.GDbackgdayObjects1.length = 0;
gdjs.admatayCode.GDbackgdayObjects2.length = 0;
gdjs.admatayCode.GDscoreclockObjects1.length = 0;
gdjs.admatayCode.GDscoreclockObjects2.length = 0;
gdjs.admatayCode.GDStageScoreTextObjects1.length = 0;
gdjs.admatayCode.GDStageScoreTextObjects2.length = 0;
gdjs.admatayCode.GDhadalObjects1.length = 0;
gdjs.admatayCode.GDhadalObjects2.length = 0;
gdjs.admatayCode.GDstartgameObjects1.length = 0;
gdjs.admatayCode.GDstartgameObjects2.length = 0;
gdjs.admatayCode.GDmenubuttonObjects1.length = 0;
gdjs.admatayCode.GDmenubuttonObjects2.length = 0;
gdjs.admatayCode.GDback2menuObjects1.length = 0;
gdjs.admatayCode.GDback2menuObjects2.length = 0;
gdjs.admatayCode.GDmenubannerObjects1.length = 0;
gdjs.admatayCode.GDmenubannerObjects2.length = 0;

gdjs.admatayCode.eventsList0(runtimeScene);
gdjs.admatayCode.GDadteaserObjects1.length = 0;
gdjs.admatayCode.GDadteaserObjects2.length = 0;
gdjs.admatayCode.GDbackgroundObjects1.length = 0;
gdjs.admatayCode.GDbackgroundObjects2.length = 0;
gdjs.admatayCode.GDoverlayObjects1.length = 0;
gdjs.admatayCode.GDoverlayObjects2.length = 0;
gdjs.admatayCode.GDwhiteflashObjects1.length = 0;
gdjs.admatayCode.GDwhiteflashObjects2.length = 0;
gdjs.admatayCode.GDmenashObjects1.length = 0;
gdjs.admatayCode.GDmenashObjects2.length = 0;
gdjs.admatayCode.GDstage1backObjects1.length = 0;
gdjs.admatayCode.GDstage1backObjects2.length = 0;
gdjs.admatayCode.GDDisq1Objects1.length = 0;
gdjs.admatayCode.GDDisq1Objects2.length = 0;
gdjs.admatayCode.GDDisq2Objects1.length = 0;
gdjs.admatayCode.GDDisq2Objects2.length = 0;
gdjs.admatayCode.GDDisq3Objects1.length = 0;
gdjs.admatayCode.GDDisq3Objects2.length = 0;
gdjs.admatayCode.GDD9Objects1.length = 0;
gdjs.admatayCode.GDD9Objects2.length = 0;
gdjs.admatayCode.GDStageTimerTextObjects1.length = 0;
gdjs.admatayCode.GDStageTimerTextObjects2.length = 0;
gdjs.admatayCode.GDbackgdayObjects1.length = 0;
gdjs.admatayCode.GDbackgdayObjects2.length = 0;
gdjs.admatayCode.GDscoreclockObjects1.length = 0;
gdjs.admatayCode.GDscoreclockObjects2.length = 0;
gdjs.admatayCode.GDStageScoreTextObjects1.length = 0;
gdjs.admatayCode.GDStageScoreTextObjects2.length = 0;
gdjs.admatayCode.GDhadalObjects1.length = 0;
gdjs.admatayCode.GDhadalObjects2.length = 0;
gdjs.admatayCode.GDstartgameObjects1.length = 0;
gdjs.admatayCode.GDstartgameObjects2.length = 0;
gdjs.admatayCode.GDmenubuttonObjects1.length = 0;
gdjs.admatayCode.GDmenubuttonObjects2.length = 0;
gdjs.admatayCode.GDback2menuObjects1.length = 0;
gdjs.admatayCode.GDback2menuObjects2.length = 0;
gdjs.admatayCode.GDmenubannerObjects1.length = 0;
gdjs.admatayCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['admatayCode'] = gdjs.admatayCode;
