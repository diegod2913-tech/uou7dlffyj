gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1= [];
gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects2= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDGordonObjects1= [];
gdjs.Untitled_32sceneCode.GDGordonObjects2= [];
gdjs.Untitled_32sceneCode.GDDino_9595MortObjects1= [];
gdjs.Untitled_32sceneCode.GDDino_9595MortObjects2= [];
gdjs.Untitled_32sceneCode.GDFloater_9595enemyObjects1= [];
gdjs.Untitled_32sceneCode.GDFloater_9595enemyObjects2= [];
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595LeftObjects1= [];
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595LeftObjects2= [];
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595RightObjects1= [];
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595RightObjects2= [];
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595CenterObjects1= [];
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595CenterObjects2= [];
gdjs.Untitled_32sceneCode.GDSummer_9595BackgroundObjects1= [];
gdjs.Untitled_32sceneCode.GDSummer_9595BackgroundObjects2= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595arribaObjects1= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595arribaObjects2= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595abajoObjects1= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595abajoObjects2= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595derechaObjects1= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595derechaObjects2= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595izquierdaObjects1= [];
gdjs.Untitled_32sceneCode.GDtrigger_9595izquierdaObjects2= [];
gdjs.Untitled_32sceneCode.GDAreaRiesgoObjects1= [];
gdjs.Untitled_32sceneCode.GDAreaRiesgoObjects2= [];
gdjs.Untitled_32sceneCode.GDGold_9595CoinObjects1= [];
gdjs.Untitled_32sceneCode.GDGold_9595CoinObjects2= [];
gdjs.Untitled_32sceneCode.GDHeartObjects1= [];
gdjs.Untitled_32sceneCode.GDHeartObjects2= [];
gdjs.Untitled_32sceneCode.GDSpikesObjects1= [];
gdjs.Untitled_32sceneCode.GDSpikesObjects2= [];
gdjs.Untitled_32sceneCode.GDbloquefantasmaObjects1= [];
gdjs.Untitled_32sceneCode.GDbloquefantasmaObjects2= [];
gdjs.Untitled_32sceneCode.GDNewTextObjects1= [];
gdjs.Untitled_32sceneCode.GDNewTextObjects2= [];
gdjs.Untitled_32sceneCode.GDFireballObjects1= [];
gdjs.Untitled_32sceneCode.GDFireballObjects2= [];
gdjs.Untitled_32sceneCode.GDfireballObjects1= [];
gdjs.Untitled_32sceneCode.GDfireballObjects2= [];
gdjs.Untitled_32sceneCode.GDsubvida_9595tituloObjects1= [];
gdjs.Untitled_32sceneCode.GDsubvida_9595tituloObjects2= [];
gdjs.Untitled_32sceneCode.GDsubvida_9595numeroObjects1= [];
gdjs.Untitled_32sceneCode.GDsubvida_9595numeroObjects2= [];
gdjs.Untitled_32sceneCode.GDflagObjects1= [];
gdjs.Untitled_32sceneCode.GDflagObjects2= [];
gdjs.Untitled_32sceneCode.GDA_9595ButtonObjects1= [];
gdjs.Untitled_32sceneCode.GDA_9595ButtonObjects2= [];
gdjs.Untitled_32sceneCode.GDX_9595ButtonObjects1= [];
gdjs.Untitled_32sceneCode.GDX_9595ButtonObjects2= [];
gdjs.Untitled_32sceneCode.GDTransparentDarkJoystickObjects1= [];
gdjs.Untitled_32sceneCode.GDTransparentDarkJoystickObjects2= [];
gdjs.Untitled_32sceneCode.GDflyObjects1= [];
gdjs.Untitled_32sceneCode.GDflyObjects2= [];
gdjs.Untitled_32sceneCode.GDbeeObjects1= [];
gdjs.Untitled_32sceneCode.GDbeeObjects2= [];
gdjs.Untitled_32sceneCode.GDDino_9595VitaObjects1= [];
gdjs.Untitled_32sceneCode.GDDino_9595VitaObjects2= [];


gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlackSquareDecoratedButton"), gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1[k] = gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "menu", true);
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGordonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGordonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595MortObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595MortObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFloater_9595enemyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFloater_9595enemyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595LeftObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595LeftObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595RightObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595RightObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595CenterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595CenterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595BackgroundObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595BackgroundObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595arribaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595arribaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595abajoObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595abajoObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595derechaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595derechaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595izquierdaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595izquierdaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDAreaRiesgoObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDAreaRiesgoObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGold_9595CoinObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGold_9595CoinObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDHeartObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHeartObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSpikesObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSpikesObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbloquefantasmaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbloquefantasmaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFireballObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFireballObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDfireballObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDfireballObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595tituloObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595tituloObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595numeroObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595numeroObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDflagObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDflagObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDA_9595ButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDA_9595ButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDX_9595ButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDX_9595ButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDTransparentDarkJoystickObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDTransparentDarkJoystickObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDflyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDflyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbeeObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbeeObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595VitaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595VitaObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);
gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBlackSquareDecoratedButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGordonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGordonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595MortObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595MortObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFloater_9595enemyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFloater_9595enemyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595LeftObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595LeftObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595RightObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595RightObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595CenterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595Tile_9595Platform_9595CenterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595BackgroundObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSummer_9595BackgroundObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595arribaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595arribaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595abajoObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595abajoObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595derechaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595derechaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595izquierdaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtrigger_9595izquierdaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDAreaRiesgoObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDAreaRiesgoObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGold_9595CoinObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGold_9595CoinObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDHeartObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHeartObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSpikesObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSpikesObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbloquefantasmaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbloquefantasmaObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFireballObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFireballObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDfireballObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDfireballObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595tituloObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595tituloObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595numeroObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDsubvida_9595numeroObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDflagObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDflagObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDA_9595ButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDA_9595ButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDX_9595ButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDX_9595ButtonObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDTransparentDarkJoystickObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDTransparentDarkJoystickObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDflyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDflyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbeeObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbeeObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595VitaObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDDino_9595VitaObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
