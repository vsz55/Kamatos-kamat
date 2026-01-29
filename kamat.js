//Készíts webes alkalmazást kamatos kamat számolására. 
// A számoláshoz meg kell adni a kiindulási összeget, a kamat értékét, valamint azt, hány évvel későbbi összegre vagyunk kíváncsiak. 
// A feladat során jelenítsük meg azt is, hogy melyik évben hogyan változik az összeg.

//Segédfüggvények
function $(id) {
	return document.getElementById(id);
}

//Feldolgozó függvények
function kamatSzamitas(alap, kamat) {
	return alap * (1 + kamat / 100);
}
function kamatosKamatok(alap, kamat, ev) {
	var osszegek = [alap];
	for (var i = 0; i < ev; i++) {
		var alap = kamatSzamitas(alap, kamat);
		osszegek.push(alap);
	}
	return osszegek;
};

//Kiírás
function osszegekbolSorok(osszegek) {
	var s = '';
	for (var i = 0; i < osszegek.length; i++) {
		s += 
			'<tr>'+
				'<td>'+i+'.év ' + '</td>'+
				'<td>'+Math.round(osszegek[i])+'</td>'+
				'<td>'+' Ft' +'</td>'
			'</tr>';
	};
	return s;
}

//Eseménykezelők, beolvasás
function szamol() {
	//Beolvasás
	var alap 	= $('alap').value;
	var kamat 	= $('kamat').value;
	var ev 		= $('ev').value;

	//Feldolgozás
	var osszegek = kamatosKamatok(alap, kamat, ev);
	
	//Kiírás
	$('tablazat').innerHTML = osszegekbolSorok(osszegek);
}
function init() {
	//Eseménykezelők regisztrálása
	$('gomb').addEventListener('click', szamol, false);
};
window.addEventListener('load', init, false);