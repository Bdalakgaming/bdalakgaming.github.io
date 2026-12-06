gdjs.recordsCode = {};
gdjs.recordsCode.localVariables = [];
gdjs.recordsCode.idToCallbackMap = new Map();
gdjs.recordsCode.GDrecbackObjects1= [];
gdjs.recordsCode.GDrecbackObjects2= [];
gdjs.recordsCode.GDScore01TextObjects1= [];
gdjs.recordsCode.GDScore01TextObjects2= [];
gdjs.recordsCode.GDScore02TextObjects1= [];
gdjs.recordsCode.GDScore02TextObjects2= [];
gdjs.recordsCode.GDScore03TextObjects1= [];
gdjs.recordsCode.GDScore03TextObjects2= [];
gdjs.recordsCode.GDScore04TextObjects1= [];
gdjs.recordsCode.GDScore04TextObjects2= [];
gdjs.recordsCode.GDScore05TextObjects1= [];
gdjs.recordsCode.GDScore05TextObjects2= [];
gdjs.recordsCode.GDScore06TextObjects1= [];
gdjs.recordsCode.GDScore06TextObjects2= [];
gdjs.recordsCode.GDScore07TextObjects1= [];
gdjs.recordsCode.GDScore07TextObjects2= [];
gdjs.recordsCode.GDScore08TextObjects1= [];
gdjs.recordsCode.GDScore08TextObjects2= [];
gdjs.recordsCode.GDScore09TextObjects1= [];
gdjs.recordsCode.GDScore09TextObjects2= [];
gdjs.recordsCode.GDScore10TextObjects1= [];
gdjs.recordsCode.GDScore10TextObjects2= [];
gdjs.recordsCode.GDTotalScoreTextObjects1= [];
gdjs.recordsCode.GDTotalScoreTextObjects2= [];
gdjs.recordsCode.GDovermehObjects1= [];
gdjs.recordsCode.GDovermehObjects2= [];
gdjs.recordsCode.GDcreepmehObjects1= [];
gdjs.recordsCode.GDcreepmehObjects2= [];
gdjs.recordsCode.GDs10fail2Objects1= [];
gdjs.recordsCode.GDs10fail2Objects2= [];
gdjs.recordsCode.GDs10goodObjects1= [];
gdjs.recordsCode.GDs10goodObjects2= [];
gdjs.recordsCode.GDbackgroundObjects1= [];
gdjs.recordsCode.GDbackgroundObjects2= [];
gdjs.recordsCode.GDoverlayObjects1= [];
gdjs.recordsCode.GDoverlayObjects2= [];
gdjs.recordsCode.GDwhiteflashObjects1= [];
gdjs.recordsCode.GDwhiteflashObjects2= [];
gdjs.recordsCode.GDmenashObjects1= [];
gdjs.recordsCode.GDmenashObjects2= [];
gdjs.recordsCode.GDstage1backObjects1= [];
gdjs.recordsCode.GDstage1backObjects2= [];
gdjs.recordsCode.GDDisq1Objects1= [];
gdjs.recordsCode.GDDisq1Objects2= [];
gdjs.recordsCode.GDDisq2Objects1= [];
gdjs.recordsCode.GDDisq2Objects2= [];
gdjs.recordsCode.GDDisq3Objects1= [];
gdjs.recordsCode.GDDisq3Objects2= [];
gdjs.recordsCode.GDD9Objects1= [];
gdjs.recordsCode.GDD9Objects2= [];
gdjs.recordsCode.GDStageTimerTextObjects1= [];
gdjs.recordsCode.GDStageTimerTextObjects2= [];
gdjs.recordsCode.GDbackgdayObjects1= [];
gdjs.recordsCode.GDbackgdayObjects2= [];
gdjs.recordsCode.GDscoreclockObjects1= [];
gdjs.recordsCode.GDscoreclockObjects2= [];
gdjs.recordsCode.GDStageScoreTextObjects1= [];
gdjs.recordsCode.GDStageScoreTextObjects2= [];
gdjs.recordsCode.GDhadalObjects1= [];
gdjs.recordsCode.GDhadalObjects2= [];
gdjs.recordsCode.GDstartgameObjects1= [];
gdjs.recordsCode.GDstartgameObjects2= [];
gdjs.recordsCode.GDmenubuttonObjects1= [];
gdjs.recordsCode.GDmenubuttonObjects2= [];
gdjs.recordsCode.GDback2menuObjects1= [];
gdjs.recordsCode.GDback2menuObjects2= [];
gdjs.recordsCode.GDmenubannerObjects1= [];
gdjs.recordsCode.GDmenubannerObjects2= [];


gdjs.recordsCode.mapOfGDgdjs_9546recordsCode_9546GDcreepmehObjects1Objects = Hashtable.newFrom({"creepmeh": gdjs.recordsCode.GDcreepmehObjects1});
gdjs.recordsCode.mapOfGDgdjs_9546recordsCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.recordsCode.GDmenubuttonObjects1});
gdjs.recordsCode.mapOfGDgdjs_9546recordsCode_9546GDmenubuttonObjects1Objects = Hashtable.newFrom({"menubutton": gdjs.recordsCode.GDmenubuttonObjects1});
gdjs.recordsCode.eventsList0 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("creepmeh"), gdjs.recordsCode.GDcreepmehObjects1);
gdjs.copyArray(runtimeScene.getObjects("s10fail2"), gdjs.recordsCode.GDs10fail2Objects1);
gdjs.copyArray(runtimeScene.getObjects("s10good"), gdjs.recordsCode.GDs10goodObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(120);
}
{for(var i = 0, len = gdjs.recordsCode.GDcreepmehObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDcreepmehObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.recordsCode.GDcreepmehObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDcreepmehObjects1[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
{for(var i = 0, len = gdjs.recordsCode.GDs10fail2Objects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10fail2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.recordsCode.GDs10goodObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10goodObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Score01Text"), gdjs.recordsCode.GDScore01TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score02Text"), gdjs.recordsCode.GDScore02TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score03Text"), gdjs.recordsCode.GDScore03TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score04Text"), gdjs.recordsCode.GDScore04TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score05Text"), gdjs.recordsCode.GDScore05TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score06Text"), gdjs.recordsCode.GDScore06TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score07Text"), gdjs.recordsCode.GDScore07TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score08Text"), gdjs.recordsCode.GDScore08TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score09Text"), gdjs.recordsCode.GDScore09TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score10Text"), gdjs.recordsCode.GDScore10TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("TotalScoreText"), gdjs.recordsCode.GDTotalScoreTextObjects1);
{for(var i = 0, len = gdjs.recordsCode.GDScore01TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore01TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore02TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore02TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore03TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore03TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore04TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore04TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore05TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore05TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore06TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore06TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore07TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore07TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore08TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore08TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore09TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore09TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDScore10TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore10TextObjects1[i].getBehavior("Text").setText("?");
}
}
{for(var i = 0, len = gdjs.recordsCode.GDTotalScoreTextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDTotalScoreTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round((runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) * 10) / 10));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("creepmeh"), gdjs.recordsCode.GDcreepmehObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.recordsCode.mapOfGDgdjs_9546recordsCode_9546GDcreepmehObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Score10Text"), gdjs.recordsCode.GDScore10TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("TotalScoreText"), gdjs.recordsCode.GDTotalScoreTextObjects1);
/* Reuse gdjs.recordsCode.GDcreepmehObjects1 */
gdjs.copyArray(runtimeScene.getObjects("s10fail2"), gdjs.recordsCode.GDs10fail2Objects1);
gdjs.copyArray(runtimeScene.getObjects("s10good"), gdjs.recordsCode.GDs10goodObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
{for(var i = 0, len = gdjs.recordsCode.GDcreepmehObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDcreepmehObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.recordsCode.GDcreepmehObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDcreepmehObjects1[i].getBehavior("Scale").setScale(1.2);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(10);
}
{for(var i = 0, len = gdjs.recordsCode.GDScore10TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore10TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDTotalScoreTextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDTotalScoreTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round((runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) * 10) / 10));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDs10goodObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10goodObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.recordsCode.GDs10fail2Objects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10fail2Objects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Stage10MessageTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(Math.round((runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) * 10) / 10);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage1Score", runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage2Score", runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage3Score", runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage4Score", runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage5Score", runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage6Score", runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage7Score", runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage8Score", runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage9Score", runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage10Score", runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastTotalScore", runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("creepmeh"), gdjs.recordsCode.GDcreepmehObjects1);
{for(var i = 0, len = gdjs.recordsCode.GDcreepmehObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDcreepmehObjects1[i].setX(gdjs.recordsCode.GDcreepmehObjects1[i].getX() - (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("creepmeh"), gdjs.recordsCode.GDcreepmehObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.recordsCode.GDcreepmehObjects1.length;i<l;++i) {
    if ( gdjs.recordsCode.GDcreepmehObjects1[i].getX() < -300 ) {
        isConditionTrue_0 = true;
        gdjs.recordsCode.GDcreepmehObjects1[k] = gdjs.recordsCode.GDcreepmehObjects1[i];
        ++k;
    }
}
gdjs.recordsCode.GDcreepmehObjects1.length = k;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Score10Text"), gdjs.recordsCode.GDScore10TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("TotalScoreText"), gdjs.recordsCode.GDTotalScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("s10fail2"), gdjs.recordsCode.GDs10fail2Objects1);
gdjs.copyArray(runtimeScene.getObjects("s10good"), gdjs.recordsCode.GDs10goodObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
{for(var i = 0, len = gdjs.recordsCode.GDScore10TextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDScore10TextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDTotalScoreTextObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDTotalScoreTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round((runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) * 10) / 10));
}
}
{for(var i = 0, len = gdjs.recordsCode.GDs10fail2Objects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10fail2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.recordsCode.GDs10goodObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10goodObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Stage10MessageTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(Math.round((runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() + runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) * 10) / 10);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage1Score", runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage2Score", runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage3Score", runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage4Score", runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage5Score", runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage6Score", runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage7Score", runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage8Score", runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage9Score", runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastStage10Score", runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("PlayerProfile", "LastTotalScore", runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber());
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Stage10MessageTimer") > 6;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("s10fail2"), gdjs.recordsCode.GDs10fail2Objects1);
gdjs.copyArray(runtimeScene.getObjects("s10good"), gdjs.recordsCode.GDs10goodObjects1);
{for(var i = 0, len = gdjs.recordsCode.GDs10fail2Objects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10fail2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.recordsCode.GDs10goodObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDs10goodObjects1[i].hide();
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.recordsCode.GDmenubuttonObjects1);
{for(var i = 0, len = gdjs.recordsCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.recordsCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.recordsCode.mapOfGDgdjs_9546recordsCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.recordsCode.GDmenubuttonObjects1 */
{for(var i = 0, len = gdjs.recordsCode.GDmenubuttonObjects1.length ;i < len;++i) {
    gdjs.recordsCode.GDmenubuttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("menubutton"), gdjs.recordsCode.GDmenubuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.recordsCode.mapOfGDgdjs_9546recordsCode_9546GDmenubuttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.recordsCode.GDmenubuttonObjects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, (gdjs.RuntimeObject.getVariableString(((gdjs.recordsCode.GDmenubuttonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.recordsCode.GDmenubuttonObjects1[0].getVariables()).getFromIndex(0))), false);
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

gdjs.recordsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.recordsCode.GDrecbackObjects1.length = 0;
gdjs.recordsCode.GDrecbackObjects2.length = 0;
gdjs.recordsCode.GDScore01TextObjects1.length = 0;
gdjs.recordsCode.GDScore01TextObjects2.length = 0;
gdjs.recordsCode.GDScore02TextObjects1.length = 0;
gdjs.recordsCode.GDScore02TextObjects2.length = 0;
gdjs.recordsCode.GDScore03TextObjects1.length = 0;
gdjs.recordsCode.GDScore03TextObjects2.length = 0;
gdjs.recordsCode.GDScore04TextObjects1.length = 0;
gdjs.recordsCode.GDScore04TextObjects2.length = 0;
gdjs.recordsCode.GDScore05TextObjects1.length = 0;
gdjs.recordsCode.GDScore05TextObjects2.length = 0;
gdjs.recordsCode.GDScore06TextObjects1.length = 0;
gdjs.recordsCode.GDScore06TextObjects2.length = 0;
gdjs.recordsCode.GDScore07TextObjects1.length = 0;
gdjs.recordsCode.GDScore07TextObjects2.length = 0;
gdjs.recordsCode.GDScore08TextObjects1.length = 0;
gdjs.recordsCode.GDScore08TextObjects2.length = 0;
gdjs.recordsCode.GDScore09TextObjects1.length = 0;
gdjs.recordsCode.GDScore09TextObjects2.length = 0;
gdjs.recordsCode.GDScore10TextObjects1.length = 0;
gdjs.recordsCode.GDScore10TextObjects2.length = 0;
gdjs.recordsCode.GDTotalScoreTextObjects1.length = 0;
gdjs.recordsCode.GDTotalScoreTextObjects2.length = 0;
gdjs.recordsCode.GDovermehObjects1.length = 0;
gdjs.recordsCode.GDovermehObjects2.length = 0;
gdjs.recordsCode.GDcreepmehObjects1.length = 0;
gdjs.recordsCode.GDcreepmehObjects2.length = 0;
gdjs.recordsCode.GDs10fail2Objects1.length = 0;
gdjs.recordsCode.GDs10fail2Objects2.length = 0;
gdjs.recordsCode.GDs10goodObjects1.length = 0;
gdjs.recordsCode.GDs10goodObjects2.length = 0;
gdjs.recordsCode.GDbackgroundObjects1.length = 0;
gdjs.recordsCode.GDbackgroundObjects2.length = 0;
gdjs.recordsCode.GDoverlayObjects1.length = 0;
gdjs.recordsCode.GDoverlayObjects2.length = 0;
gdjs.recordsCode.GDwhiteflashObjects1.length = 0;
gdjs.recordsCode.GDwhiteflashObjects2.length = 0;
gdjs.recordsCode.GDmenashObjects1.length = 0;
gdjs.recordsCode.GDmenashObjects2.length = 0;
gdjs.recordsCode.GDstage1backObjects1.length = 0;
gdjs.recordsCode.GDstage1backObjects2.length = 0;
gdjs.recordsCode.GDDisq1Objects1.length = 0;
gdjs.recordsCode.GDDisq1Objects2.length = 0;
gdjs.recordsCode.GDDisq2Objects1.length = 0;
gdjs.recordsCode.GDDisq2Objects2.length = 0;
gdjs.recordsCode.GDDisq3Objects1.length = 0;
gdjs.recordsCode.GDDisq3Objects2.length = 0;
gdjs.recordsCode.GDD9Objects1.length = 0;
gdjs.recordsCode.GDD9Objects2.length = 0;
gdjs.recordsCode.GDStageTimerTextObjects1.length = 0;
gdjs.recordsCode.GDStageTimerTextObjects2.length = 0;
gdjs.recordsCode.GDbackgdayObjects1.length = 0;
gdjs.recordsCode.GDbackgdayObjects2.length = 0;
gdjs.recordsCode.GDscoreclockObjects1.length = 0;
gdjs.recordsCode.GDscoreclockObjects2.length = 0;
gdjs.recordsCode.GDStageScoreTextObjects1.length = 0;
gdjs.recordsCode.GDStageScoreTextObjects2.length = 0;
gdjs.recordsCode.GDhadalObjects1.length = 0;
gdjs.recordsCode.GDhadalObjects2.length = 0;
gdjs.recordsCode.GDstartgameObjects1.length = 0;
gdjs.recordsCode.GDstartgameObjects2.length = 0;
gdjs.recordsCode.GDmenubuttonObjects1.length = 0;
gdjs.recordsCode.GDmenubuttonObjects2.length = 0;
gdjs.recordsCode.GDback2menuObjects1.length = 0;
gdjs.recordsCode.GDback2menuObjects2.length = 0;
gdjs.recordsCode.GDmenubannerObjects1.length = 0;
gdjs.recordsCode.GDmenubannerObjects2.length = 0;

gdjs.recordsCode.eventsList0(runtimeScene);
gdjs.recordsCode.GDrecbackObjects1.length = 0;
gdjs.recordsCode.GDrecbackObjects2.length = 0;
gdjs.recordsCode.GDScore01TextObjects1.length = 0;
gdjs.recordsCode.GDScore01TextObjects2.length = 0;
gdjs.recordsCode.GDScore02TextObjects1.length = 0;
gdjs.recordsCode.GDScore02TextObjects2.length = 0;
gdjs.recordsCode.GDScore03TextObjects1.length = 0;
gdjs.recordsCode.GDScore03TextObjects2.length = 0;
gdjs.recordsCode.GDScore04TextObjects1.length = 0;
gdjs.recordsCode.GDScore04TextObjects2.length = 0;
gdjs.recordsCode.GDScore05TextObjects1.length = 0;
gdjs.recordsCode.GDScore05TextObjects2.length = 0;
gdjs.recordsCode.GDScore06TextObjects1.length = 0;
gdjs.recordsCode.GDScore06TextObjects2.length = 0;
gdjs.recordsCode.GDScore07TextObjects1.length = 0;
gdjs.recordsCode.GDScore07TextObjects2.length = 0;
gdjs.recordsCode.GDScore08TextObjects1.length = 0;
gdjs.recordsCode.GDScore08TextObjects2.length = 0;
gdjs.recordsCode.GDScore09TextObjects1.length = 0;
gdjs.recordsCode.GDScore09TextObjects2.length = 0;
gdjs.recordsCode.GDScore10TextObjects1.length = 0;
gdjs.recordsCode.GDScore10TextObjects2.length = 0;
gdjs.recordsCode.GDTotalScoreTextObjects1.length = 0;
gdjs.recordsCode.GDTotalScoreTextObjects2.length = 0;
gdjs.recordsCode.GDovermehObjects1.length = 0;
gdjs.recordsCode.GDovermehObjects2.length = 0;
gdjs.recordsCode.GDcreepmehObjects1.length = 0;
gdjs.recordsCode.GDcreepmehObjects2.length = 0;
gdjs.recordsCode.GDs10fail2Objects1.length = 0;
gdjs.recordsCode.GDs10fail2Objects2.length = 0;
gdjs.recordsCode.GDs10goodObjects1.length = 0;
gdjs.recordsCode.GDs10goodObjects2.length = 0;
gdjs.recordsCode.GDbackgroundObjects1.length = 0;
gdjs.recordsCode.GDbackgroundObjects2.length = 0;
gdjs.recordsCode.GDoverlayObjects1.length = 0;
gdjs.recordsCode.GDoverlayObjects2.length = 0;
gdjs.recordsCode.GDwhiteflashObjects1.length = 0;
gdjs.recordsCode.GDwhiteflashObjects2.length = 0;
gdjs.recordsCode.GDmenashObjects1.length = 0;
gdjs.recordsCode.GDmenashObjects2.length = 0;
gdjs.recordsCode.GDstage1backObjects1.length = 0;
gdjs.recordsCode.GDstage1backObjects2.length = 0;
gdjs.recordsCode.GDDisq1Objects1.length = 0;
gdjs.recordsCode.GDDisq1Objects2.length = 0;
gdjs.recordsCode.GDDisq2Objects1.length = 0;
gdjs.recordsCode.GDDisq2Objects2.length = 0;
gdjs.recordsCode.GDDisq3Objects1.length = 0;
gdjs.recordsCode.GDDisq3Objects2.length = 0;
gdjs.recordsCode.GDD9Objects1.length = 0;
gdjs.recordsCode.GDD9Objects2.length = 0;
gdjs.recordsCode.GDStageTimerTextObjects1.length = 0;
gdjs.recordsCode.GDStageTimerTextObjects2.length = 0;
gdjs.recordsCode.GDbackgdayObjects1.length = 0;
gdjs.recordsCode.GDbackgdayObjects2.length = 0;
gdjs.recordsCode.GDscoreclockObjects1.length = 0;
gdjs.recordsCode.GDscoreclockObjects2.length = 0;
gdjs.recordsCode.GDStageScoreTextObjects1.length = 0;
gdjs.recordsCode.GDStageScoreTextObjects2.length = 0;
gdjs.recordsCode.GDhadalObjects1.length = 0;
gdjs.recordsCode.GDhadalObjects2.length = 0;
gdjs.recordsCode.GDstartgameObjects1.length = 0;
gdjs.recordsCode.GDstartgameObjects2.length = 0;
gdjs.recordsCode.GDmenubuttonObjects1.length = 0;
gdjs.recordsCode.GDmenubuttonObjects2.length = 0;
gdjs.recordsCode.GDback2menuObjects1.length = 0;
gdjs.recordsCode.GDback2menuObjects2.length = 0;
gdjs.recordsCode.GDmenubannerObjects1.length = 0;
gdjs.recordsCode.GDmenubannerObjects2.length = 0;


return;

}

gdjs['recordsCode'] = gdjs.recordsCode;
