//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=20; attempts=0; attemptsMax=1;
var score=0; scoreMax=100; scoreInc=5; scoreDec=0
var typeGame=0;
var tiTime=false;
var tiTimeType=2;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=false;
var tiScore=true;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Georgia, Serif";
var timeOnMessage=5; messageOk="¡ Bien hecho !"; messageTime=""; messageError="Incorrecto"; messageAttempts="Correcto "; isShowMessage=false;
var urlOk="https://drive.google.com/file/d/1bzAI579YJW8IpthgqkP2ij3JfvpgS0ol/view?usp=drive_link"; urlTime=""; urlError="https://drive.google.com/file/d/1zG1s4WfgZKawUdgBbfqq-uPCA_GeBqNs/view?usp=drive_link"; urlAttempts="https://drive.google.com/file/d/13YWJqgNwarLjIkRFP0UvWAiP_ZkTnfRB/view?usp=drive_link";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
var consolidateSuccess=0; var consolidateScore=0;
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var indexTXT=0; var txtC=['<img tabindex="0" alt="" class="imaup imaLeft" src="index_resources/media/c1_0eb30f239fd759b97c645ae41b64d700.jpg"  align="left"><p>Fábula el León y el Pastor. </p><p>  </p><p> Yendo un león por una <input aria-label="Item 1" type="text" name="item1" id="item1" class="ardoraDropInput" readonly> erró el camino, y pasando por un lugar lleno de <input aria-label="Item 2" type="text" name="item2" id="item2" class="ardoraDropInput" readonly>, se le hincó una espina en la mano, de tal manera que no podía andar por el <input aria-label="Item 3" type="text" name="item3" id="item3" class="ardoraDropInput" readonly> dolor que le causaba. </p><p> Yendo así encontró a un pastor, y llegándose a él, comenzó a menear la cola, teniendo la mano <input aria-label="Item 4" type="text" name="item4" id="item4" class="ardoraDropInput" readonly>. El pastor que lo vio venir, <input aria-label="Item 5" type="text" name="item5" id="item5" class="ardoraDropInput" readonly> por su presencia, comenzó a darle del <input aria-label="Item 6" type="text" name="item6" id="item6" class="ardoraDropInput" readonly> para que comiese, mas el <input aria-label="Item 7" type="text" name="item7" id="item7" class="ardoraDropInput" readonly> no deseaba comer, sino que le sacara la <input aria-label="Item 8" type="text" name="item8" id="item8" class="ardoraDropInput" readonly> clavada. </p><p> El <input aria-label="Item 9" type="text" name="item9" id="item9" class="ardoraDropInput" readonly> entendió lo que quería el león, y con una <input aria-label="Item 10" type="text" name="item10" id="item10" class="ardoraDropInput" readonly> aguda le abrió poco a poco el tumor, y le sacó la espina. <input aria-label="Item 11" type="text" name="item11" id="item11" class="ardoraDropInput" readonly> sano el león, lamió la mano del pastor, sentándose a su <input aria-label="Item 12" type="text" name="item12" id="item12" class="ardoraDropInput" readonly>, y poco después, ya buena la mano, se fue. </p><p> Pasados algunos años cayó el león en un <input aria-label="Item 13" type="text" name="item13" id="item13" class="ardoraDropInput" readonly>, y fue puesto en el lugar de las <input aria-label="Item 14" type="text" name="item14" id="item14" class="ardoraDropInput" readonly>. El pastor cometió un <input aria-label="Item 15" type="text" name="item15" id="item15" class="ardoraDropInput" readonly>, fue preso por la justicia y <input aria-label="Item 16" type="text" name="item16" id="item16" class="ardoraDropInput" readonly> a las bestias feroces para ser devorado por ellas. Poniéndolo en el <input aria-label="Item 17" type="text" name="item17" id="item17" class="ardoraDropInput" readonly> le echaron casualmente a aquel mismo león, el cual salió para <input aria-label="Item 18" type="text" name="item18" id="item18" class="ardoraDropInput" readonly> sobre él con gran furia, pero llegando al pastor, luego que lo encontró, se sentó a su lado y lo defendió de las demás fieras. Todos se llenaron de admiración viendo cosa tan <input aria-label="Item 19" type="text" name="item19" id="item19" class="ardoraDropInput" readonly>, y sabida del pastor la verdad del hecho, se les dio <input aria-label="Item 20" type="text" name="item20" id="item20" class="ardoraDropInput" readonly> a ambos. </p><p>  </p><p> Nadie sea ingrato al beneficio que recibe, antes bien se muestre siempre agradecido, </p><p> y lo pague cuando se le ofreciera la ocasión. </p><p>  </p><p> Autor: Esopo </p><p> Autoras del Ova: Loyda Cabrera y Landy Núñez </p><p> </p>'];
var answers=["anfiteatro","pastor","ganado","arrojarse","montaña","lazo","sentenciado","extraordinaria","espina","delito","libertad","zarzas","sumo","alzada","lezna","Sintiose","turbado","fieras","león","lado"];
var a=["MTc=","OQ==","Ng==","MTg=","MQ==","MTM=","MTY=","MTk=","OA==","MTU=","MjA=","Mg==","Mw==","NA==","MTA=","MTE=","NQ==","MTQ=","Nw==","MTI="];
var itemCorr=["0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0"];
var itemHelp=["","","","","","","","","","","","","","","","","","","",""];
var animationX=[]; animationY=[]; animationPosX=[]; animationPosY=[]; animationLetter=[];
var wordsGame="aW5kZXg="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var textBNext="";
var fHelp="Verdana, Geneva, sans-serif";
var imaW=["270","300","300","300"];
var imaH=["159","225","225","225"];
var info=["","","",""];
