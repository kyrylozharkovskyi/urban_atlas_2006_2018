var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_CartoDbPositron_1 = new ol.layer.Tile({
            'title': 'CartoDb Positron',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_UA_Jasien_zmiany_2 = new ol.format.GeoJSON();
var features_UA_Jasien_zmiany_2 = format_UA_Jasien_zmiany_2.readFeatures(json_UA_Jasien_zmiany_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UA_Jasien_zmiany_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UA_Jasien_zmiany_2.addFeatures(features_UA_Jasien_zmiany_2);
var lyr_UA_Jasien_zmiany_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UA_Jasien_zmiany_2, 
                style: style_UA_Jasien_zmiany_2,
                popuplayertitle: 'UA_Jasien_zmiany',
                interactive: true,
    title: 'UA_Jasien_zmiany<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_0.png" /> 11100: Continuous Urban fabric (S.L. > 80%)<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_1.png" /> 11210: Discontinuous Dense Urban Fabric (S.L.: 50% - 80%)<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_2.png" /> 11220: Discontinuous Medium Density Urban Fabric (S.L.: 30% - 50%)<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_3.png" /> 11230: Discontinuous Low Density Urban Fabric (S.L.: 10% - 30%)<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_4.png" /> 11240: Discontinuous very low density urban fabric (S.L. < 10%)<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_5.png" /> 11300: Isolated Structures<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_6.png" /> 12100: Industrial, commercial, public, military and private units<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_7.png" /> 12210: Fast transit roads and associated land<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_8.png" /> 12220: Other roads and associated land<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_9.png" /> 12230: Railways and associated land<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_10.png" /> 12300: Port areas<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_11.png" /> 12400: Airports<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_12.png" /> 13100: Mineral extraction and dump sites<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_13.png" /> 13300: Construction sites<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_14.png" /> 13400: Land without current use<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_15.png" /> 14100: Green urban areas<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_16.png" /> 14200: Sports and leisure facilities<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_17.png" /> 21000: Arable land (annual crops)<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_18.png" /> 31000: Forests<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_19.png" /> 32000: Herbaceous vegetation associations<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_20.png" /> 33000: Open spaces with little or no vegetations<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_21.png" /> 40000: Wetlands<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_22.png" /> 50000: Water<br />\
    <img src="styles/legend/UA_Jasien_zmiany_2_23.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(false);lyr_CartoDbPositron_1.setVisible(true);lyr_UA_Jasien_zmiany_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_CartoDbPositron_1,lyr_UA_Jasien_zmiany_2];
lyr_UA_Jasien_zmiany_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'CODE2006': 'CODE2006', 'ITEM2006': 'ITEM2006', 'id_2': 'id_2', 'code_2018': 'code_2018', 'class_2018': 'class_2018', 'zmiana': 'zmiana', 'jaka_zmiana': 'jaka_zmiana', 'powierzchnia_mkw': 'powierzchnia_mkw', });
lyr_UA_Jasien_zmiany_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'CODE2006': 'TextEdit', 'ITEM2006': 'TextEdit', 'id_2': 'TextEdit', 'code_2018': 'TextEdit', 'class_2018': 'TextEdit', 'zmiana': 'TextEdit', 'jaka_zmiana': 'TextEdit', 'powierzchnia_mkw': 'TextEdit', });
lyr_UA_Jasien_zmiany_2.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'CODE2006': 'hidden field', 'ITEM2006': 'hidden field', 'id_2': 'hidden field', 'code_2018': 'hidden field', 'class_2018': 'no label', 'zmiana': 'hidden field', 'jaka_zmiana': 'no label', 'powierzchnia_mkw': 'no label', });
lyr_UA_Jasien_zmiany_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});