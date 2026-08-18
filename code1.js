gdjs.EndCode = {};
gdjs.EndCode.localVariables = [];
gdjs.EndCode.idToCallbackMap = new Map();
gdjs.EndCode.GDNewSpriteObjects1= [];
gdjs.EndCode.GDNewSpriteObjects2= [];
gdjs.EndCode.GDNewSprite2Objects1= [];
gdjs.EndCode.GDNewSprite2Objects2= [];
gdjs.EndCode.GDWinObjects1= [];
gdjs.EndCode.GDWinObjects2= [];


gdjs.EndCode.asyncCallback16994868 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.EndCode.localVariables);
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
gdjs.EndCode.localVariables.length = 0;
}
gdjs.EndCode.idToCallbackMap.set(16994868, gdjs.EndCode.asyncCallback16994868);
gdjs.EndCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.EndCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(20), (runtimeScene) => (gdjs.EndCode.asyncCallback16994868(runtimeScene, asyncObjectsList)), 16994868, asyncObjectsList);
}
}

}


};gdjs.EndCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "ba6e4a9b5f9611b4121092f7cbe5d073d022d007276679ea4a13b3a572e45728_Fanfare X.aac", false, 100, 1);
}

{ //Subevents
gdjs.EndCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.EndCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EndCode.GDNewSpriteObjects1.length = 0;
gdjs.EndCode.GDNewSpriteObjects2.length = 0;
gdjs.EndCode.GDNewSprite2Objects1.length = 0;
gdjs.EndCode.GDNewSprite2Objects2.length = 0;
gdjs.EndCode.GDWinObjects1.length = 0;
gdjs.EndCode.GDWinObjects2.length = 0;

gdjs.EndCode.eventsList1(runtimeScene);
gdjs.EndCode.GDNewSpriteObjects1.length = 0;
gdjs.EndCode.GDNewSpriteObjects2.length = 0;
gdjs.EndCode.GDNewSprite2Objects1.length = 0;
gdjs.EndCode.GDNewSprite2Objects2.length = 0;
gdjs.EndCode.GDWinObjects1.length = 0;
gdjs.EndCode.GDWinObjects2.length = 0;


return;

}

gdjs['EndCode'] = gdjs.EndCode;
