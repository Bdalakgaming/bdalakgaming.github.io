gdjs.stage7Code = {};
gdjs.stage7Code.localVariables = [];
gdjs.stage7Code.idToCallbackMap = new Map();
gdjs.stage7Code.forEachIndex3 = 0;

gdjs.stage7Code.forEachObjects3 = [];

gdjs.stage7Code.forEachTemporary3 = null;

gdjs.stage7Code.forEachTotalCount3 = 0;

gdjs.stage7Code.GDbasemapObjects1= [];
gdjs.stage7Code.GDbasemapObjects2= [];
gdjs.stage7Code.GDbasemapObjects3= [];
gdjs.stage7Code.GDbasemapObjects4= [];
gdjs.stage7Code.GDbasemapObjects5= [];
gdjs.stage7Code.GDbasemapObjects6= [];
gdjs.stage7Code.GDbasemapObjects7= [];
gdjs.stage7Code.GDwallObjects1= [];
gdjs.stage7Code.GDwallObjects2= [];
gdjs.stage7Code.GDwallObjects3= [];
gdjs.stage7Code.GDwallObjects4= [];
gdjs.stage7Code.GDwallObjects5= [];
gdjs.stage7Code.GDwallObjects6= [];
gdjs.stage7Code.GDwallObjects7= [];
gdjs.stage7Code.GDD9TopObjects1= [];
gdjs.stage7Code.GDD9TopObjects2= [];
gdjs.stage7Code.GDD9TopObjects3= [];
gdjs.stage7Code.GDD9TopObjects4= [];
gdjs.stage7Code.GDD9TopObjects5= [];
gdjs.stage7Code.GDD9TopObjects6= [];
gdjs.stage7Code.GDD9TopObjects7= [];
gdjs.stage7Code.GDmehrunObjects1= [];
gdjs.stage7Code.GDmehrunObjects2= [];
gdjs.stage7Code.GDmehrunObjects3= [];
gdjs.stage7Code.GDmehrunObjects4= [];
gdjs.stage7Code.GDmehrunObjects5= [];
gdjs.stage7Code.GDmehrunObjects6= [];
gdjs.stage7Code.GDmehrunObjects7= [];
gdjs.stage7Code.GDenterancePObjects1= [];
gdjs.stage7Code.GDenterancePObjects2= [];
gdjs.stage7Code.GDenterancePObjects3= [];
gdjs.stage7Code.GDenterancePObjects4= [];
gdjs.stage7Code.GDenterancePObjects5= [];
gdjs.stage7Code.GDenterancePObjects6= [];
gdjs.stage7Code.GDenterancePObjects7= [];
gdjs.stage7Code.GDbackgroundObjects1= [];
gdjs.stage7Code.GDbackgroundObjects2= [];
gdjs.stage7Code.GDbackgroundObjects3= [];
gdjs.stage7Code.GDbackgroundObjects4= [];
gdjs.stage7Code.GDbackgroundObjects5= [];
gdjs.stage7Code.GDbackgroundObjects6= [];
gdjs.stage7Code.GDbackgroundObjects7= [];
gdjs.stage7Code.GDoverlayObjects1= [];
gdjs.stage7Code.GDoverlayObjects2= [];
gdjs.stage7Code.GDoverlayObjects3= [];
gdjs.stage7Code.GDoverlayObjects4= [];
gdjs.stage7Code.GDoverlayObjects5= [];
gdjs.stage7Code.GDoverlayObjects6= [];
gdjs.stage7Code.GDoverlayObjects7= [];
gdjs.stage7Code.GDwhiteflashObjects1= [];
gdjs.stage7Code.GDwhiteflashObjects2= [];
gdjs.stage7Code.GDwhiteflashObjects3= [];
gdjs.stage7Code.GDwhiteflashObjects4= [];
gdjs.stage7Code.GDwhiteflashObjects5= [];
gdjs.stage7Code.GDwhiteflashObjects6= [];
gdjs.stage7Code.GDwhiteflashObjects7= [];
gdjs.stage7Code.GDmenashObjects1= [];
gdjs.stage7Code.GDmenashObjects2= [];
gdjs.stage7Code.GDmenashObjects3= [];
gdjs.stage7Code.GDmenashObjects4= [];
gdjs.stage7Code.GDmenashObjects5= [];
gdjs.stage7Code.GDmenashObjects6= [];
gdjs.stage7Code.GDmenashObjects7= [];
gdjs.stage7Code.GDstage1backObjects1= [];
gdjs.stage7Code.GDstage1backObjects2= [];
gdjs.stage7Code.GDstage1backObjects3= [];
gdjs.stage7Code.GDstage1backObjects4= [];
gdjs.stage7Code.GDstage1backObjects5= [];
gdjs.stage7Code.GDstage1backObjects6= [];
gdjs.stage7Code.GDstage1backObjects7= [];
gdjs.stage7Code.GDDisq1Objects1= [];
gdjs.stage7Code.GDDisq1Objects2= [];
gdjs.stage7Code.GDDisq1Objects3= [];
gdjs.stage7Code.GDDisq1Objects4= [];
gdjs.stage7Code.GDDisq1Objects5= [];
gdjs.stage7Code.GDDisq1Objects6= [];
gdjs.stage7Code.GDDisq1Objects7= [];
gdjs.stage7Code.GDDisq2Objects1= [];
gdjs.stage7Code.GDDisq2Objects2= [];
gdjs.stage7Code.GDDisq2Objects3= [];
gdjs.stage7Code.GDDisq2Objects4= [];
gdjs.stage7Code.GDDisq2Objects5= [];
gdjs.stage7Code.GDDisq2Objects6= [];
gdjs.stage7Code.GDDisq2Objects7= [];
gdjs.stage7Code.GDDisq3Objects1= [];
gdjs.stage7Code.GDDisq3Objects2= [];
gdjs.stage7Code.GDDisq3Objects3= [];
gdjs.stage7Code.GDDisq3Objects4= [];
gdjs.stage7Code.GDDisq3Objects5= [];
gdjs.stage7Code.GDDisq3Objects6= [];
gdjs.stage7Code.GDDisq3Objects7= [];
gdjs.stage7Code.GDD9Objects1= [];
gdjs.stage7Code.GDD9Objects2= [];
gdjs.stage7Code.GDD9Objects3= [];
gdjs.stage7Code.GDD9Objects4= [];
gdjs.stage7Code.GDD9Objects5= [];
gdjs.stage7Code.GDD9Objects6= [];
gdjs.stage7Code.GDD9Objects7= [];
gdjs.stage7Code.GDStageTimerTextObjects1= [];
gdjs.stage7Code.GDStageTimerTextObjects2= [];
gdjs.stage7Code.GDStageTimerTextObjects3= [];
gdjs.stage7Code.GDStageTimerTextObjects4= [];
gdjs.stage7Code.GDStageTimerTextObjects5= [];
gdjs.stage7Code.GDStageTimerTextObjects6= [];
gdjs.stage7Code.GDStageTimerTextObjects7= [];
gdjs.stage7Code.GDbackgdayObjects1= [];
gdjs.stage7Code.GDbackgdayObjects2= [];
gdjs.stage7Code.GDbackgdayObjects3= [];
gdjs.stage7Code.GDbackgdayObjects4= [];
gdjs.stage7Code.GDbackgdayObjects5= [];
gdjs.stage7Code.GDbackgdayObjects6= [];
gdjs.stage7Code.GDbackgdayObjects7= [];
gdjs.stage7Code.GDscoreclockObjects1= [];
gdjs.stage7Code.GDscoreclockObjects2= [];
gdjs.stage7Code.GDscoreclockObjects3= [];
gdjs.stage7Code.GDscoreclockObjects4= [];
gdjs.stage7Code.GDscoreclockObjects5= [];
gdjs.stage7Code.GDscoreclockObjects6= [];
gdjs.stage7Code.GDscoreclockObjects7= [];
gdjs.stage7Code.GDStageScoreTextObjects1= [];
gdjs.stage7Code.GDStageScoreTextObjects2= [];
gdjs.stage7Code.GDStageScoreTextObjects3= [];
gdjs.stage7Code.GDStageScoreTextObjects4= [];
gdjs.stage7Code.GDStageScoreTextObjects5= [];
gdjs.stage7Code.GDStageScoreTextObjects6= [];
gdjs.stage7Code.GDStageScoreTextObjects7= [];
gdjs.stage7Code.GDhadalObjects1= [];
gdjs.stage7Code.GDhadalObjects2= [];
gdjs.stage7Code.GDhadalObjects3= [];
gdjs.stage7Code.GDhadalObjects4= [];
gdjs.stage7Code.GDhadalObjects5= [];
gdjs.stage7Code.GDhadalObjects6= [];
gdjs.stage7Code.GDhadalObjects7= [];
gdjs.stage7Code.GDstartgameObjects1= [];
gdjs.stage7Code.GDstartgameObjects2= [];
gdjs.stage7Code.GDstartgameObjects3= [];
gdjs.stage7Code.GDstartgameObjects4= [];
gdjs.stage7Code.GDstartgameObjects5= [];
gdjs.stage7Code.GDstartgameObjects6= [];
gdjs.stage7Code.GDstartgameObjects7= [];
gdjs.stage7Code.GDmenubuttonObjects1= [];
gdjs.stage7Code.GDmenubuttonObjects2= [];
gdjs.stage7Code.GDmenubuttonObjects3= [];
gdjs.stage7Code.GDmenubuttonObjects4= [];
gdjs.stage7Code.GDmenubuttonObjects5= [];
gdjs.stage7Code.GDmenubuttonObjects6= [];
gdjs.stage7Code.GDmenubuttonObjects7= [];
gdjs.stage7Code.GDback2menuObjects1= [];
gdjs.stage7Code.GDback2menuObjects2= [];
gdjs.stage7Code.GDback2menuObjects3= [];
gdjs.stage7Code.GDback2menuObjects4= [];
gdjs.stage7Code.GDback2menuObjects5= [];
gdjs.stage7Code.GDback2menuObjects6= [];
gdjs.stage7Code.GDback2menuObjects7= [];
gdjs.stage7Code.GDmenubannerObjects1= [];
gdjs.stage7Code.GDmenubannerObjects2= [];
gdjs.stage7Code.GDmenubannerObjects3= [];
gdjs.stage7Code.GDmenubannerObjects4= [];
gdjs.stage7Code.GDmenubannerObjects5= [];
gdjs.stage7Code.GDmenubannerObjects6= [];
gdjs.stage7Code.GDmenubannerObjects7= [];


gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDD9TopObjects1Objects = Hashtable.newFrom({"D9Top": gdjs.stage7Code.GDD9TopObjects1});
gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDwallObjects1Objects = Hashtable.newFrom({"wall": gdjs.stage7Code.GDwallObjects1});
gdjs.stage7Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.stage7Code.GDD9TopObjects1, gdjs.stage7Code.GDD9TopObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDD9TopObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDD9TopObjects2[i].getVariableString(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)) == "Up" ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDD9TopObjects2[k] = gdjs.stage7Code.GDD9TopObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDD9TopObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDD9TopObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setY(gdjs.stage7Code.GDD9TopObjects2[i].getY() - (gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(4).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(gdjs.stage7Code.GDD9TopObjects1, gdjs.stage7Code.GDD9TopObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDD9TopObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDD9TopObjects2[i].getVariableString(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)) == "Down" ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDD9TopObjects2[k] = gdjs.stage7Code.GDD9TopObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDD9TopObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDD9TopObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setY(gdjs.stage7Code.GDD9TopObjects2[i].getY() + (gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(4).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(gdjs.stage7Code.GDD9TopObjects1, gdjs.stage7Code.GDD9TopObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDD9TopObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDD9TopObjects2[i].getVariableString(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)) == "Left" ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDD9TopObjects2[k] = gdjs.stage7Code.GDD9TopObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDD9TopObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDD9TopObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setX(gdjs.stage7Code.GDD9TopObjects2[i].getX() - (gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(4).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(gdjs.stage7Code.GDD9TopObjects1, gdjs.stage7Code.GDD9TopObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDD9TopObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDD9TopObjects2[i].getVariableString(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)) == "Right" ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDD9TopObjects2[k] = gdjs.stage7Code.GDD9TopObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDD9TopObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDD9TopObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setX(gdjs.stage7Code.GDD9TopObjects2[i].getX() + (gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(4).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

/* Reuse gdjs.stage7Code.GDD9TopObjects1 */
gdjs.copyArray(runtimeScene.getObjects("wall"), gdjs.stage7Code.GDwallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDD9TopObjects1Objects, gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDwallObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDD9TopObjects1 */
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects1[i].setX(gdjs.stage7Code.GDD9TopObjects1[i].getVariables().getFromIndex(1).getAsNumber());
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects1[i].setY(gdjs.stage7Code.GDD9TopObjects1[i].getVariables().getFromIndex(0).getAsNumber());
}
}
}

}


};gdjs.stage7Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].returnVariable(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)).setString("Up");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setAngle(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].returnVariable(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)).setString("Down");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setAngle(180);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].returnVariable(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)).setString("Left");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setAngle(-90);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].returnVariable(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)).setString("Right");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setAngle(90);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects1);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects1[i].returnVariable(gdjs.stage7Code.GDD9TopObjects1[i].getVariables().getFromIndex(1)).setNumber((gdjs.stage7Code.GDD9TopObjects1[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects1[i].returnVariable(gdjs.stage7Code.GDD9TopObjects1[i].getVariables().getFromIndex(0)).setNumber((gdjs.stage7Code.GDD9TopObjects1[i].getPointY("")));
}
}

{ //Subevents
gdjs.stage7Code.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDenterancePObjects3Objects = Hashtable.newFrom({"enteranceP": gdjs.stage7Code.GDenterancePObjects3});
gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDmehrunObjects3Objects = Hashtable.newFrom({"mehrun": gdjs.stage7Code.GDmehrunObjects3});
gdjs.stage7Code.eventsList2 = function(runtimeScene) {

};gdjs.stage7Code.eventsList3 = function(runtimeScene) {

{


const repeatCount3 = 30;
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {
gdjs.copyArray(gdjs.stage7Code.GDenterancePObjects2, gdjs.stage7Code.GDenterancePObjects3);

gdjs.stage7Code.GDmehrunObjects3.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDenterancePObjects3Objects);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDmehrunObjects3Objects, (( gdjs.stage7Code.GDenterancePObjects3.length === 0 ) ? 0 :gdjs.stage7Code.GDenterancePObjects3[0].getPointX("")), (( gdjs.stage7Code.GDenterancePObjects3.length === 0 ) ? 0 :gdjs.stage7Code.GDenterancePObjects3[0].getPointY("")), "Mehablim");
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].getBehavior("Scale").setScale(0.1);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].getBehavior("Pathfinding").setSpeed(gdjs.randomInRange(150, 250));
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].getBehavior("Pathfinding").setRotateObject(false);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].returnVariable(gdjs.stage7Code.GDmehrunObjects3[i].getVariables().getFromIndex(4)).setNumber((( gdjs.stage7Code.GDenterancePObjects3.length === 0 ) ? 0 :gdjs.stage7Code.GDenterancePObjects3[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].returnVariable(gdjs.stage7Code.GDmehrunObjects3[i].getVariables().getFromIndex(3)).setNumber((( gdjs.stage7Code.GDenterancePObjects3.length === 0 ) ? 0 :gdjs.stage7Code.GDenterancePObjects3[0].getPointY("")));
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].getBehavior("Pathfinding").moveTo(runtimeScene, gdjs.randomInRange(50, 1030), gdjs.randomInRange(50, 1870));
}
}
}
}

}


};gdjs.stage7Code.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.stage7Code.GDmehrunObjects5, gdjs.stage7Code.GDmehrunObjects6);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.stage7Code.GDmehrunObjects6.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects6[0].getVariables()).getFromIndex(2).getAsNumber() > 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects6 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects6.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects6[i].setAngle(-90);
}
}
}

}


{

/* Reuse gdjs.stage7Code.GDmehrunObjects5 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.stage7Code.GDmehrunObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects5[0].getVariables()).getFromIndex(2).getAsNumber() < 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects5 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects5.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects5[i].setAngle(90);
}
}
}

}


};gdjs.stage7Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.stage7Code.GDmehrunObjects4, gdjs.stage7Code.GDmehrunObjects5);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.stage7Code.GDmehrunObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects5[0].getVariables()).getFromIndex(1).getAsNumber() > 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects5 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects5.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects5[i].setAngle(0);
}
}
}

}


{

/* Reuse gdjs.stage7Code.GDmehrunObjects4 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (((gdjs.stage7Code.GDmehrunObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects4[0].getVariables()).getFromIndex(1).getAsNumber() < 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects4 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects4.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects4[i].setAngle(180);
}
}
}

}


};gdjs.stage7Code.eventsList6 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(gdjs.stage7Code.GDmehrunObjects4, gdjs.stage7Code.GDmehrunObjects5);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs(((gdjs.stage7Code.GDmehrunObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects5[0].getVariables()).getFromIndex(2).getAsNumber()) > Math.abs(((gdjs.stage7Code.GDmehrunObjects5.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects5[0].getVariables()).getFromIndex(1).getAsNumber()));
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage7Code.eventsList4(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {

{ //Subevents
gdjs.stage7Code.eventsList5(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.stage7Code.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.stage7Code.GDmehrunObjects3, gdjs.stage7Code.GDmehrunObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs(((gdjs.stage7Code.GDmehrunObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects4[0].getVariables()).getFromIndex(2).getAsNumber()) + Math.abs(((gdjs.stage7Code.GDmehrunObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.stage7Code.GDmehrunObjects4[0].getVariables()).getFromIndex(1).getAsNumber()) > 0.5);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage7Code.eventsList6(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.stage7Code.GDmehrunObjects3, gdjs.stage7Code.GDmehrunObjects4);

{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects4.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects4[i].returnVariable(gdjs.stage7Code.GDmehrunObjects4[i].getVariables().getFromIndex(4)).setNumber((gdjs.stage7Code.GDmehrunObjects4[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects4.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects4[i].returnVariable(gdjs.stage7Code.GDmehrunObjects4[i].getVariables().getFromIndex(3)).setNumber((gdjs.stage7Code.GDmehrunObjects4[i].getPointY("")));
}
}
}

}


};gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDD9TopObjects2Objects = Hashtable.newFrom({"D9Top": gdjs.stage7Code.GDD9TopObjects2});
gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDmehrunObjects2Objects = Hashtable.newFrom({"mehrun": gdjs.stage7Code.GDmehrunObjects2});
gdjs.stage7Code.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("enteranceP"), gdjs.stage7Code.GDenterancePObjects2);
gdjs.copyArray(runtimeScene.getObjects("hadal"), gdjs.stage7Code.GDhadalObjects2);
gdjs.copyArray(runtimeScene.getObjects("wall"), gdjs.stage7Code.GDwallObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDwallObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDwallObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDenterancePObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDenterancePObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDhadalObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDhadalObjects2[i].hide();
}
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "stage2_intro");
}

{ //Subevents
gdjs.stage7Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mehrun"), gdjs.stage7Code.GDmehrunObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDmehrunObjects2[i].getBehavior("Pathfinding").destinationReached() ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects2[k] = gdjs.stage7Code.GDmehrunObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDmehrunObjects2[i].getVariableNumber(gdjs.stage7Code.GDmehrunObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects2[k] = gdjs.stage7Code.GDmehrunObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].getBehavior("Pathfinding").moveTo(runtimeScene, gdjs.randomInRange(50, 1030), gdjs.randomInRange(50, 1870));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mehrun"), gdjs.stage7Code.GDmehrunObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects2.length;i<l;++i) {
    if ( !(gdjs.stage7Code.GDmehrunObjects2[i].getBehavior("Pathfinding").pathFound()) ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects2[k] = gdjs.stage7Code.GDmehrunObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDmehrunObjects2[i].getVariableNumber(gdjs.stage7Code.GDmehrunObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects2[k] = gdjs.stage7Code.GDmehrunObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].getBehavior("Pathfinding").moveTo(runtimeScene, gdjs.randomInRange(50, 1030), gdjs.randomInRange(50, 1870));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mehrun"), gdjs.stage7Code.GDmehrunObjects2);

for (gdjs.stage7Code.forEachIndex3 = 0;gdjs.stage7Code.forEachIndex3 < gdjs.stage7Code.GDmehrunObjects2.length;++gdjs.stage7Code.forEachIndex3) {
gdjs.stage7Code.GDmehrunObjects3.length = 0;


gdjs.stage7Code.forEachTemporary3 = gdjs.stage7Code.GDmehrunObjects2[gdjs.stage7Code.forEachIndex3];
gdjs.stage7Code.GDmehrunObjects3.push(gdjs.stage7Code.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].returnVariable(gdjs.stage7Code.GDmehrunObjects3[i].getVariables().getFromIndex(2)).setNumber((gdjs.stage7Code.GDmehrunObjects3[i].getPointX("")) - gdjs.stage7Code.GDmehrunObjects3[i].getVariables().getFromIndex(4).getAsNumber());
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects3[i].returnVariable(gdjs.stage7Code.GDmehrunObjects3[i].getVariables().getFromIndex(1)).setNumber((gdjs.stage7Code.GDmehrunObjects3[i].getPointY("")) - gdjs.stage7Code.GDmehrunObjects3[i].getVariables().getFromIndex(3).getAsNumber());
}
}

{ //Subevents: 
gdjs.stage7Code.eventsList7(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
gdjs.copyArray(runtimeScene.getObjects("mehrun"), gdjs.stage7Code.GDmehrunObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDD9TopObjects2Objects, gdjs.stage7Code.mapOfGDgdjs_9546stage7Code_9546GDmehrunObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects2.length;i<l;++i) {
    if ( gdjs.stage7Code.GDmehrunObjects2[i].getVariableNumber(gdjs.stage7Code.GDmehrunObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects2[k] = gdjs.stage7Code.GDmehrunObjects2[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects2 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].returnVariable(gdjs.stage7Code.GDmehrunObjects2[i].getVariables().getFromIndex(0)).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(12).add(1);
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].getBehavior("Scale").setScale(0.3);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].activateBehavior("Pathfinding", false);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects2[i].resetTimer("DeleteTimer");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mehrun"), gdjs.stage7Code.GDmehrunObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects1.length;i<l;++i) {
    if ( gdjs.stage7Code.GDmehrunObjects1[i].getVariableNumber(gdjs.stage7Code.GDmehrunObjects1[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects1[k] = gdjs.stage7Code.GDmehrunObjects1[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.stage7Code.GDmehrunObjects1.length;i<l;++i) {
    if ( gdjs.stage7Code.GDmehrunObjects1[i].getTimerElapsedTimeInSecondsOrNaN("DeleteTimer") > 2 ) {
        isConditionTrue_0 = true;
        gdjs.stage7Code.GDmehrunObjects1[k] = gdjs.stage7Code.GDmehrunObjects1[i];
        ++k;
    }
}
gdjs.stage7Code.GDmehrunObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.stage7Code.GDmehrunObjects1 */
{for(var i = 0, len = gdjs.stage7Code.GDmehrunObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDmehrunObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.stage7Code.eventsList9 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects3);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects3[i].returnVariable(gdjs.stage7Code.GDD9TopObjects3[i].getVariables().getFromIndex(2)).setString("Right");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects3.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects3[i].setAngle(90);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() < 0 - runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].returnVariable(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)).setString("Left");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setAngle(-90);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.stage7Code.eventsList10 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects2);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].returnVariable(gdjs.stage7Code.GDD9TopObjects2[i].getVariables().getFromIndex(2)).setString("Down");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects2[i].setAngle(180);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() < 0 - runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("D9Top"), gdjs.stage7Code.GDD9TopObjects1);
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects1[i].returnVariable(gdjs.stage7Code.GDD9TopObjects1[i].getVariables().getFromIndex(2)).setString("Up");
}
}
{for(var i = 0, len = gdjs.stage7Code.GDD9TopObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDD9TopObjects1[i].setAngle(0);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.stage7Code.eventsList11 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber()) > Math.abs(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()));
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.stage7Code.eventsList9(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {

{ //Subevents
gdjs.stage7Code.eventsList10(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.stage7Code.eventsList12 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (Math.abs(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber()) < runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (Math.abs(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()) < runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {

{ //Subevents
gdjs.stage7Code.eventsList11(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.stage7Code.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(0);
}

{ //Subevents
gdjs.stage7Code.eventsList12(runtimeScene);} //End of subevents
}

}


};gdjs.stage7Code.eventsList14 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
}

}


};gdjs.stage7Code.eventsList15 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "levelselect", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "stage2_intro", true);
}
}

}


};gdjs.stage7Code.asyncCallback28734972 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.stage7Code.localVariables);

{ //Subevents
gdjs.stage7Code.eventsList15(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.stage7Code.localVariables.length = 0;
}
gdjs.stage7Code.idToCallbackMap.set(28734972, gdjs.stage7Code.asyncCallback28734972);
gdjs.stage7Code.eventsList16 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.stage7Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.stage7Code.asyncCallback28734972(runtimeScene, asyncObjectsList)), 28734972, asyncObjectsList);
}
}

}


};gdjs.stage7Code.eventsList17 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage7Code.GDStageScoreTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("scoreclock"), gdjs.stage7Code.GDscoreclockObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(30);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(1);
}
{for(var i = 0, len = gdjs.stage7Code.GDscoreclockObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDscoreclockObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.stage7Code.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDStageScoreTextObjects2[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StageScoreText"), gdjs.stage7Code.GDStageScoreTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("scoreclock"), gdjs.stage7Code.GDscoreclockObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(Math.min(10, Math.floor(runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber() * 10 / 30)));
}
{for(var i = 0, len = gdjs.stage7Code.GDscoreclockObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDscoreclockObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDStageScoreTextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.stage7Code.GDStageScoreTextObjects2.length ;i < len;++i) {
    gdjs.stage7Code.GDStageScoreTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()) + "/10");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EndStageTimer");
}

{ //Subevents
gdjs.stage7Code.eventsList14(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "EndStageTimer") > 3;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hadal"), gdjs.stage7Code.GDhadalObjects1);
{for(var i = 0, len = gdjs.stage7Code.GDhadalObjects1.length ;i < len;++i) {
    gdjs.stage7Code.GDhadalObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.stage7Code.eventsList16(runtimeScene);} //End of subevents
}

}


};gdjs.stage7Code.eventsList18 = function(runtimeScene) {

{


gdjs.stage7Code.eventsList1(runtimeScene);
}


{


gdjs.stage7Code.eventsList8(runtimeScene);
}


{


gdjs.stage7Code.eventsList13(runtimeScene);
}


{


gdjs.stage7Code.eventsList17(runtimeScene);
}


};

gdjs.stage7Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.stage7Code.GDbasemapObjects1.length = 0;
gdjs.stage7Code.GDbasemapObjects2.length = 0;
gdjs.stage7Code.GDbasemapObjects3.length = 0;
gdjs.stage7Code.GDbasemapObjects4.length = 0;
gdjs.stage7Code.GDbasemapObjects5.length = 0;
gdjs.stage7Code.GDbasemapObjects6.length = 0;
gdjs.stage7Code.GDbasemapObjects7.length = 0;
gdjs.stage7Code.GDwallObjects1.length = 0;
gdjs.stage7Code.GDwallObjects2.length = 0;
gdjs.stage7Code.GDwallObjects3.length = 0;
gdjs.stage7Code.GDwallObjects4.length = 0;
gdjs.stage7Code.GDwallObjects5.length = 0;
gdjs.stage7Code.GDwallObjects6.length = 0;
gdjs.stage7Code.GDwallObjects7.length = 0;
gdjs.stage7Code.GDD9TopObjects1.length = 0;
gdjs.stage7Code.GDD9TopObjects2.length = 0;
gdjs.stage7Code.GDD9TopObjects3.length = 0;
gdjs.stage7Code.GDD9TopObjects4.length = 0;
gdjs.stage7Code.GDD9TopObjects5.length = 0;
gdjs.stage7Code.GDD9TopObjects6.length = 0;
gdjs.stage7Code.GDD9TopObjects7.length = 0;
gdjs.stage7Code.GDmehrunObjects1.length = 0;
gdjs.stage7Code.GDmehrunObjects2.length = 0;
gdjs.stage7Code.GDmehrunObjects3.length = 0;
gdjs.stage7Code.GDmehrunObjects4.length = 0;
gdjs.stage7Code.GDmehrunObjects5.length = 0;
gdjs.stage7Code.GDmehrunObjects6.length = 0;
gdjs.stage7Code.GDmehrunObjects7.length = 0;
gdjs.stage7Code.GDenterancePObjects1.length = 0;
gdjs.stage7Code.GDenterancePObjects2.length = 0;
gdjs.stage7Code.GDenterancePObjects3.length = 0;
gdjs.stage7Code.GDenterancePObjects4.length = 0;
gdjs.stage7Code.GDenterancePObjects5.length = 0;
gdjs.stage7Code.GDenterancePObjects6.length = 0;
gdjs.stage7Code.GDenterancePObjects7.length = 0;
gdjs.stage7Code.GDbackgroundObjects1.length = 0;
gdjs.stage7Code.GDbackgroundObjects2.length = 0;
gdjs.stage7Code.GDbackgroundObjects3.length = 0;
gdjs.stage7Code.GDbackgroundObjects4.length = 0;
gdjs.stage7Code.GDbackgroundObjects5.length = 0;
gdjs.stage7Code.GDbackgroundObjects6.length = 0;
gdjs.stage7Code.GDbackgroundObjects7.length = 0;
gdjs.stage7Code.GDoverlayObjects1.length = 0;
gdjs.stage7Code.GDoverlayObjects2.length = 0;
gdjs.stage7Code.GDoverlayObjects3.length = 0;
gdjs.stage7Code.GDoverlayObjects4.length = 0;
gdjs.stage7Code.GDoverlayObjects5.length = 0;
gdjs.stage7Code.GDoverlayObjects6.length = 0;
gdjs.stage7Code.GDoverlayObjects7.length = 0;
gdjs.stage7Code.GDwhiteflashObjects1.length = 0;
gdjs.stage7Code.GDwhiteflashObjects2.length = 0;
gdjs.stage7Code.GDwhiteflashObjects3.length = 0;
gdjs.stage7Code.GDwhiteflashObjects4.length = 0;
gdjs.stage7Code.GDwhiteflashObjects5.length = 0;
gdjs.stage7Code.GDwhiteflashObjects6.length = 0;
gdjs.stage7Code.GDwhiteflashObjects7.length = 0;
gdjs.stage7Code.GDmenashObjects1.length = 0;
gdjs.stage7Code.GDmenashObjects2.length = 0;
gdjs.stage7Code.GDmenashObjects3.length = 0;
gdjs.stage7Code.GDmenashObjects4.length = 0;
gdjs.stage7Code.GDmenashObjects5.length = 0;
gdjs.stage7Code.GDmenashObjects6.length = 0;
gdjs.stage7Code.GDmenashObjects7.length = 0;
gdjs.stage7Code.GDstage1backObjects1.length = 0;
gdjs.stage7Code.GDstage1backObjects2.length = 0;
gdjs.stage7Code.GDstage1backObjects3.length = 0;
gdjs.stage7Code.GDstage1backObjects4.length = 0;
gdjs.stage7Code.GDstage1backObjects5.length = 0;
gdjs.stage7Code.GDstage1backObjects6.length = 0;
gdjs.stage7Code.GDstage1backObjects7.length = 0;
gdjs.stage7Code.GDDisq1Objects1.length = 0;
gdjs.stage7Code.GDDisq1Objects2.length = 0;
gdjs.stage7Code.GDDisq1Objects3.length = 0;
gdjs.stage7Code.GDDisq1Objects4.length = 0;
gdjs.stage7Code.GDDisq1Objects5.length = 0;
gdjs.stage7Code.GDDisq1Objects6.length = 0;
gdjs.stage7Code.GDDisq1Objects7.length = 0;
gdjs.stage7Code.GDDisq2Objects1.length = 0;
gdjs.stage7Code.GDDisq2Objects2.length = 0;
gdjs.stage7Code.GDDisq2Objects3.length = 0;
gdjs.stage7Code.GDDisq2Objects4.length = 0;
gdjs.stage7Code.GDDisq2Objects5.length = 0;
gdjs.stage7Code.GDDisq2Objects6.length = 0;
gdjs.stage7Code.GDDisq2Objects7.length = 0;
gdjs.stage7Code.GDDisq3Objects1.length = 0;
gdjs.stage7Code.GDDisq3Objects2.length = 0;
gdjs.stage7Code.GDDisq3Objects3.length = 0;
gdjs.stage7Code.GDDisq3Objects4.length = 0;
gdjs.stage7Code.GDDisq3Objects5.length = 0;
gdjs.stage7Code.GDDisq3Objects6.length = 0;
gdjs.stage7Code.GDDisq3Objects7.length = 0;
gdjs.stage7Code.GDD9Objects1.length = 0;
gdjs.stage7Code.GDD9Objects2.length = 0;
gdjs.stage7Code.GDD9Objects3.length = 0;
gdjs.stage7Code.GDD9Objects4.length = 0;
gdjs.stage7Code.GDD9Objects5.length = 0;
gdjs.stage7Code.GDD9Objects6.length = 0;
gdjs.stage7Code.GDD9Objects7.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects1.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects2.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects3.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects4.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects5.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects6.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects7.length = 0;
gdjs.stage7Code.GDbackgdayObjects1.length = 0;
gdjs.stage7Code.GDbackgdayObjects2.length = 0;
gdjs.stage7Code.GDbackgdayObjects3.length = 0;
gdjs.stage7Code.GDbackgdayObjects4.length = 0;
gdjs.stage7Code.GDbackgdayObjects5.length = 0;
gdjs.stage7Code.GDbackgdayObjects6.length = 0;
gdjs.stage7Code.GDbackgdayObjects7.length = 0;
gdjs.stage7Code.GDscoreclockObjects1.length = 0;
gdjs.stage7Code.GDscoreclockObjects2.length = 0;
gdjs.stage7Code.GDscoreclockObjects3.length = 0;
gdjs.stage7Code.GDscoreclockObjects4.length = 0;
gdjs.stage7Code.GDscoreclockObjects5.length = 0;
gdjs.stage7Code.GDscoreclockObjects6.length = 0;
gdjs.stage7Code.GDscoreclockObjects7.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects1.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects2.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects3.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects4.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects5.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects6.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects7.length = 0;
gdjs.stage7Code.GDhadalObjects1.length = 0;
gdjs.stage7Code.GDhadalObjects2.length = 0;
gdjs.stage7Code.GDhadalObjects3.length = 0;
gdjs.stage7Code.GDhadalObjects4.length = 0;
gdjs.stage7Code.GDhadalObjects5.length = 0;
gdjs.stage7Code.GDhadalObjects6.length = 0;
gdjs.stage7Code.GDhadalObjects7.length = 0;
gdjs.stage7Code.GDstartgameObjects1.length = 0;
gdjs.stage7Code.GDstartgameObjects2.length = 0;
gdjs.stage7Code.GDstartgameObjects3.length = 0;
gdjs.stage7Code.GDstartgameObjects4.length = 0;
gdjs.stage7Code.GDstartgameObjects5.length = 0;
gdjs.stage7Code.GDstartgameObjects6.length = 0;
gdjs.stage7Code.GDstartgameObjects7.length = 0;
gdjs.stage7Code.GDmenubuttonObjects1.length = 0;
gdjs.stage7Code.GDmenubuttonObjects2.length = 0;
gdjs.stage7Code.GDmenubuttonObjects3.length = 0;
gdjs.stage7Code.GDmenubuttonObjects4.length = 0;
gdjs.stage7Code.GDmenubuttonObjects5.length = 0;
gdjs.stage7Code.GDmenubuttonObjects6.length = 0;
gdjs.stage7Code.GDmenubuttonObjects7.length = 0;
gdjs.stage7Code.GDback2menuObjects1.length = 0;
gdjs.stage7Code.GDback2menuObjects2.length = 0;
gdjs.stage7Code.GDback2menuObjects3.length = 0;
gdjs.stage7Code.GDback2menuObjects4.length = 0;
gdjs.stage7Code.GDback2menuObjects5.length = 0;
gdjs.stage7Code.GDback2menuObjects6.length = 0;
gdjs.stage7Code.GDback2menuObjects7.length = 0;
gdjs.stage7Code.GDmenubannerObjects1.length = 0;
gdjs.stage7Code.GDmenubannerObjects2.length = 0;
gdjs.stage7Code.GDmenubannerObjects3.length = 0;
gdjs.stage7Code.GDmenubannerObjects4.length = 0;
gdjs.stage7Code.GDmenubannerObjects5.length = 0;
gdjs.stage7Code.GDmenubannerObjects6.length = 0;
gdjs.stage7Code.GDmenubannerObjects7.length = 0;

gdjs.stage7Code.eventsList18(runtimeScene);
gdjs.stage7Code.GDbasemapObjects1.length = 0;
gdjs.stage7Code.GDbasemapObjects2.length = 0;
gdjs.stage7Code.GDbasemapObjects3.length = 0;
gdjs.stage7Code.GDbasemapObjects4.length = 0;
gdjs.stage7Code.GDbasemapObjects5.length = 0;
gdjs.stage7Code.GDbasemapObjects6.length = 0;
gdjs.stage7Code.GDbasemapObjects7.length = 0;
gdjs.stage7Code.GDwallObjects1.length = 0;
gdjs.stage7Code.GDwallObjects2.length = 0;
gdjs.stage7Code.GDwallObjects3.length = 0;
gdjs.stage7Code.GDwallObjects4.length = 0;
gdjs.stage7Code.GDwallObjects5.length = 0;
gdjs.stage7Code.GDwallObjects6.length = 0;
gdjs.stage7Code.GDwallObjects7.length = 0;
gdjs.stage7Code.GDD9TopObjects1.length = 0;
gdjs.stage7Code.GDD9TopObjects2.length = 0;
gdjs.stage7Code.GDD9TopObjects3.length = 0;
gdjs.stage7Code.GDD9TopObjects4.length = 0;
gdjs.stage7Code.GDD9TopObjects5.length = 0;
gdjs.stage7Code.GDD9TopObjects6.length = 0;
gdjs.stage7Code.GDD9TopObjects7.length = 0;
gdjs.stage7Code.GDmehrunObjects1.length = 0;
gdjs.stage7Code.GDmehrunObjects2.length = 0;
gdjs.stage7Code.GDmehrunObjects3.length = 0;
gdjs.stage7Code.GDmehrunObjects4.length = 0;
gdjs.stage7Code.GDmehrunObjects5.length = 0;
gdjs.stage7Code.GDmehrunObjects6.length = 0;
gdjs.stage7Code.GDmehrunObjects7.length = 0;
gdjs.stage7Code.GDenterancePObjects1.length = 0;
gdjs.stage7Code.GDenterancePObjects2.length = 0;
gdjs.stage7Code.GDenterancePObjects3.length = 0;
gdjs.stage7Code.GDenterancePObjects4.length = 0;
gdjs.stage7Code.GDenterancePObjects5.length = 0;
gdjs.stage7Code.GDenterancePObjects6.length = 0;
gdjs.stage7Code.GDenterancePObjects7.length = 0;
gdjs.stage7Code.GDbackgroundObjects1.length = 0;
gdjs.stage7Code.GDbackgroundObjects2.length = 0;
gdjs.stage7Code.GDbackgroundObjects3.length = 0;
gdjs.stage7Code.GDbackgroundObjects4.length = 0;
gdjs.stage7Code.GDbackgroundObjects5.length = 0;
gdjs.stage7Code.GDbackgroundObjects6.length = 0;
gdjs.stage7Code.GDbackgroundObjects7.length = 0;
gdjs.stage7Code.GDoverlayObjects1.length = 0;
gdjs.stage7Code.GDoverlayObjects2.length = 0;
gdjs.stage7Code.GDoverlayObjects3.length = 0;
gdjs.stage7Code.GDoverlayObjects4.length = 0;
gdjs.stage7Code.GDoverlayObjects5.length = 0;
gdjs.stage7Code.GDoverlayObjects6.length = 0;
gdjs.stage7Code.GDoverlayObjects7.length = 0;
gdjs.stage7Code.GDwhiteflashObjects1.length = 0;
gdjs.stage7Code.GDwhiteflashObjects2.length = 0;
gdjs.stage7Code.GDwhiteflashObjects3.length = 0;
gdjs.stage7Code.GDwhiteflashObjects4.length = 0;
gdjs.stage7Code.GDwhiteflashObjects5.length = 0;
gdjs.stage7Code.GDwhiteflashObjects6.length = 0;
gdjs.stage7Code.GDwhiteflashObjects7.length = 0;
gdjs.stage7Code.GDmenashObjects1.length = 0;
gdjs.stage7Code.GDmenashObjects2.length = 0;
gdjs.stage7Code.GDmenashObjects3.length = 0;
gdjs.stage7Code.GDmenashObjects4.length = 0;
gdjs.stage7Code.GDmenashObjects5.length = 0;
gdjs.stage7Code.GDmenashObjects6.length = 0;
gdjs.stage7Code.GDmenashObjects7.length = 0;
gdjs.stage7Code.GDstage1backObjects1.length = 0;
gdjs.stage7Code.GDstage1backObjects2.length = 0;
gdjs.stage7Code.GDstage1backObjects3.length = 0;
gdjs.stage7Code.GDstage1backObjects4.length = 0;
gdjs.stage7Code.GDstage1backObjects5.length = 0;
gdjs.stage7Code.GDstage1backObjects6.length = 0;
gdjs.stage7Code.GDstage1backObjects7.length = 0;
gdjs.stage7Code.GDDisq1Objects1.length = 0;
gdjs.stage7Code.GDDisq1Objects2.length = 0;
gdjs.stage7Code.GDDisq1Objects3.length = 0;
gdjs.stage7Code.GDDisq1Objects4.length = 0;
gdjs.stage7Code.GDDisq1Objects5.length = 0;
gdjs.stage7Code.GDDisq1Objects6.length = 0;
gdjs.stage7Code.GDDisq1Objects7.length = 0;
gdjs.stage7Code.GDDisq2Objects1.length = 0;
gdjs.stage7Code.GDDisq2Objects2.length = 0;
gdjs.stage7Code.GDDisq2Objects3.length = 0;
gdjs.stage7Code.GDDisq2Objects4.length = 0;
gdjs.stage7Code.GDDisq2Objects5.length = 0;
gdjs.stage7Code.GDDisq2Objects6.length = 0;
gdjs.stage7Code.GDDisq2Objects7.length = 0;
gdjs.stage7Code.GDDisq3Objects1.length = 0;
gdjs.stage7Code.GDDisq3Objects2.length = 0;
gdjs.stage7Code.GDDisq3Objects3.length = 0;
gdjs.stage7Code.GDDisq3Objects4.length = 0;
gdjs.stage7Code.GDDisq3Objects5.length = 0;
gdjs.stage7Code.GDDisq3Objects6.length = 0;
gdjs.stage7Code.GDDisq3Objects7.length = 0;
gdjs.stage7Code.GDD9Objects1.length = 0;
gdjs.stage7Code.GDD9Objects2.length = 0;
gdjs.stage7Code.GDD9Objects3.length = 0;
gdjs.stage7Code.GDD9Objects4.length = 0;
gdjs.stage7Code.GDD9Objects5.length = 0;
gdjs.stage7Code.GDD9Objects6.length = 0;
gdjs.stage7Code.GDD9Objects7.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects1.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects2.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects3.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects4.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects5.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects6.length = 0;
gdjs.stage7Code.GDStageTimerTextObjects7.length = 0;
gdjs.stage7Code.GDbackgdayObjects1.length = 0;
gdjs.stage7Code.GDbackgdayObjects2.length = 0;
gdjs.stage7Code.GDbackgdayObjects3.length = 0;
gdjs.stage7Code.GDbackgdayObjects4.length = 0;
gdjs.stage7Code.GDbackgdayObjects5.length = 0;
gdjs.stage7Code.GDbackgdayObjects6.length = 0;
gdjs.stage7Code.GDbackgdayObjects7.length = 0;
gdjs.stage7Code.GDscoreclockObjects1.length = 0;
gdjs.stage7Code.GDscoreclockObjects2.length = 0;
gdjs.stage7Code.GDscoreclockObjects3.length = 0;
gdjs.stage7Code.GDscoreclockObjects4.length = 0;
gdjs.stage7Code.GDscoreclockObjects5.length = 0;
gdjs.stage7Code.GDscoreclockObjects6.length = 0;
gdjs.stage7Code.GDscoreclockObjects7.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects1.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects2.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects3.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects4.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects5.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects6.length = 0;
gdjs.stage7Code.GDStageScoreTextObjects7.length = 0;
gdjs.stage7Code.GDhadalObjects1.length = 0;
gdjs.stage7Code.GDhadalObjects2.length = 0;
gdjs.stage7Code.GDhadalObjects3.length = 0;
gdjs.stage7Code.GDhadalObjects4.length = 0;
gdjs.stage7Code.GDhadalObjects5.length = 0;
gdjs.stage7Code.GDhadalObjects6.length = 0;
gdjs.stage7Code.GDhadalObjects7.length = 0;
gdjs.stage7Code.GDstartgameObjects1.length = 0;
gdjs.stage7Code.GDstartgameObjects2.length = 0;
gdjs.stage7Code.GDstartgameObjects3.length = 0;
gdjs.stage7Code.GDstartgameObjects4.length = 0;
gdjs.stage7Code.GDstartgameObjects5.length = 0;
gdjs.stage7Code.GDstartgameObjects6.length = 0;
gdjs.stage7Code.GDstartgameObjects7.length = 0;
gdjs.stage7Code.GDmenubuttonObjects1.length = 0;
gdjs.stage7Code.GDmenubuttonObjects2.length = 0;
gdjs.stage7Code.GDmenubuttonObjects3.length = 0;
gdjs.stage7Code.GDmenubuttonObjects4.length = 0;
gdjs.stage7Code.GDmenubuttonObjects5.length = 0;
gdjs.stage7Code.GDmenubuttonObjects6.length = 0;
gdjs.stage7Code.GDmenubuttonObjects7.length = 0;
gdjs.stage7Code.GDback2menuObjects1.length = 0;
gdjs.stage7Code.GDback2menuObjects2.length = 0;
gdjs.stage7Code.GDback2menuObjects3.length = 0;
gdjs.stage7Code.GDback2menuObjects4.length = 0;
gdjs.stage7Code.GDback2menuObjects5.length = 0;
gdjs.stage7Code.GDback2menuObjects6.length = 0;
gdjs.stage7Code.GDback2menuObjects7.length = 0;
gdjs.stage7Code.GDmenubannerObjects1.length = 0;
gdjs.stage7Code.GDmenubannerObjects2.length = 0;
gdjs.stage7Code.GDmenubannerObjects3.length = 0;
gdjs.stage7Code.GDmenubannerObjects4.length = 0;
gdjs.stage7Code.GDmenubannerObjects5.length = 0;
gdjs.stage7Code.GDmenubannerObjects6.length = 0;
gdjs.stage7Code.GDmenubannerObjects7.length = 0;


return;

}

gdjs['stage7Code'] = gdjs.stage7Code;
