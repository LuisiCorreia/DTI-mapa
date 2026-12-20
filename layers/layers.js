var wms_layers = [];

var format_ESPACOS_VERDES_TOTAIS_0 = new ol.format.GeoJSON();
var features_ESPACOS_VERDES_TOTAIS_0 = format_ESPACOS_VERDES_TOTAIS_0.readFeatures(json_ESPACOS_VERDES_TOTAIS_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ESPACOS_VERDES_TOTAIS_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ESPACOS_VERDES_TOTAIS_0.addFeatures(features_ESPACOS_VERDES_TOTAIS_0);
var lyr_ESPACOS_VERDES_TOTAIS_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ESPACOS_VERDES_TOTAIS_0, 
                style: style_ESPACOS_VERDES_TOTAIS_0,
                popuplayertitle: 'ESPACOS_VERDES_TOTAIS',
                interactive: false,
                title: '<img src="styles/legend/ESPACOS_VERDES_TOTAIS_0.png" /> ESPACOS_VERDES_TOTAIS'
            });
var format_1106_01_VIASRUAS_1 = new ol.format.GeoJSON();
var features_1106_01_VIASRUAS_1 = format_1106_01_VIASRUAS_1.readFeatures(json_1106_01_VIASRUAS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1106_01_VIASRUAS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1106_01_VIASRUAS_1.addFeatures(features_1106_01_VIASRUAS_1);
var lyr_1106_01_VIASRUAS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1106_01_VIASRUAS_1, 
                style: style_1106_01_VIASRUAS_1,
                popuplayertitle: '1106_01_VIASRUAS',
                interactive: false,
                title: '<img src="styles/legend/1106_01_VIASRUAS_1.png" /> 1106_01_VIASRUAS'
            });
var format_1106_ESTUARIO_2 = new ol.format.GeoJSON();
var features_1106_ESTUARIO_2 = format_1106_ESTUARIO_2.readFeatures(json_1106_ESTUARIO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1106_ESTUARIO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1106_ESTUARIO_2.addFeatures(features_1106_ESTUARIO_2);
var lyr_1106_ESTUARIO_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1106_ESTUARIO_2, 
                style: style_1106_ESTUARIO_2,
                popuplayertitle: '1106_ESTUARIO',
                interactive: false,
                title: '<img src="styles/legend/1106_ESTUARIO_2.png" /> 1106_ESTUARIO'
            });
var format_2026_DTI_pl_3 = new ol.format.GeoJSON();
var features_2026_DTI_pl_3 = format_2026_DTI_pl_3.readFeatures(json_2026_DTI_pl_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2026_DTI_pl_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2026_DTI_pl_3.addFeatures(features_2026_DTI_pl_3);
var lyr_2026_DTI_pl_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2026_DTI_pl_3, 
                style: style_2026_DTI_pl_3,
                popuplayertitle: '2026_DTI_pl',
                interactive: true,
                title: '<img src="styles/legend/2026_DTI_pl_3.png" /> 2026_DTI_pl'
            });
var format_2025_DTI_pl_4 = new ol.format.GeoJSON();
var features_2025_DTI_pl_4 = format_2025_DTI_pl_4.readFeatures(json_2025_DTI_pl_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2025_DTI_pl_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2025_DTI_pl_4.addFeatures(features_2025_DTI_pl_4);
var lyr_2025_DTI_pl_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2025_DTI_pl_4, 
                style: style_2025_DTI_pl_4,
                popuplayertitle: '2025_DTI_pl',
                interactive: true,
                title: '<img src="styles/legend/2025_DTI_pl_4.png" /> 2025_DTI_pl'
            });
var format_2024_DTI_pl_5 = new ol.format.GeoJSON();
var features_2024_DTI_pl_5 = format_2024_DTI_pl_5.readFeatures(json_2024_DTI_pl_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2024_DTI_pl_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2024_DTI_pl_5.addFeatures(features_2024_DTI_pl_5);
var lyr_2024_DTI_pl_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2024_DTI_pl_5, 
                style: style_2024_DTI_pl_5,
                popuplayertitle: '2024_DTI_pl',
                interactive: true,
                title: '<img src="styles/legend/2024_DTI_pl_5.png" /> 2024_DTI_pl'
            });
var format_2023_DTI_pl_6 = new ol.format.GeoJSON();
var features_2023_DTI_pl_6 = format_2023_DTI_pl_6.readFeatures(json_2023_DTI_pl_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2023_DTI_pl_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2023_DTI_pl_6.addFeatures(features_2023_DTI_pl_6);
var lyr_2023_DTI_pl_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2023_DTI_pl_6, 
                style: style_2023_DTI_pl_6,
                popuplayertitle: '2023_DTI_pl',
                interactive: true,
                title: '<img src="styles/legend/2023_DTI_pl_6.png" /> 2023_DTI_pl'
            });
var format_2022_DTI_pl_7 = new ol.format.GeoJSON();
var features_2022_DTI_pl_7 = format_2022_DTI_pl_7.readFeatures(json_2022_DTI_pl_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2022_DTI_pl_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2022_DTI_pl_7.addFeatures(features_2022_DTI_pl_7);
var lyr_2022_DTI_pl_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2022_DTI_pl_7, 
                style: style_2022_DTI_pl_7,
                popuplayertitle: '2022_DTI_pl',
                interactive: true,
                title: '<img src="styles/legend/2022_DTI_pl_7.png" /> 2022_DTI_pl'
            });
var format_2021_DTI_pl_8 = new ol.format.GeoJSON();
var features_2021_DTI_pl_8 = format_2021_DTI_pl_8.readFeatures(json_2021_DTI_pl_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2021_DTI_pl_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2021_DTI_pl_8.addFeatures(features_2021_DTI_pl_8);
var lyr_2021_DTI_pl_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2021_DTI_pl_8, 
                style: style_2021_DTI_pl_8,
                popuplayertitle: '2021_DTI_pl',
                interactive: true,
                title: '<img src="styles/legend/2021_DTI_pl_8.png" /> 2021_DTI_pl'
            });
var format_2026_DTI_9 = new ol.format.GeoJSON();
var features_2026_DTI_9 = format_2026_DTI_9.readFeatures(json_2026_DTI_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2026_DTI_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2026_DTI_9.addFeatures(features_2026_DTI_9);
var lyr_2026_DTI_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2026_DTI_9, 
                style: style_2026_DTI_9,
                popuplayertitle: '2026_DTI',
                interactive: true,
                title: '<img src="styles/legend/2026_DTI_9.png" /> 2026_DTI'
            });
var format_2025_DTI_10 = new ol.format.GeoJSON();
var features_2025_DTI_10 = format_2025_DTI_10.readFeatures(json_2025_DTI_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2025_DTI_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2025_DTI_10.addFeatures(features_2025_DTI_10);
var lyr_2025_DTI_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2025_DTI_10, 
                style: style_2025_DTI_10,
                popuplayertitle: '2025_DTI',
                interactive: true,
                title: '<img src="styles/legend/2025_DTI_10.png" /> 2025_DTI'
            });
var format_2024_DTI_11 = new ol.format.GeoJSON();
var features_2024_DTI_11 = format_2024_DTI_11.readFeatures(json_2024_DTI_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2024_DTI_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2024_DTI_11.addFeatures(features_2024_DTI_11);
var lyr_2024_DTI_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2024_DTI_11, 
                style: style_2024_DTI_11,
                popuplayertitle: '2024_DTI',
                interactive: true,
                title: '<img src="styles/legend/2024_DTI_11.png" /> 2024_DTI'
            });
var format_2023_DTI_12 = new ol.format.GeoJSON();
var features_2023_DTI_12 = format_2023_DTI_12.readFeatures(json_2023_DTI_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2023_DTI_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2023_DTI_12.addFeatures(features_2023_DTI_12);
var lyr_2023_DTI_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2023_DTI_12, 
                style: style_2023_DTI_12,
                popuplayertitle: '2023_DTI',
                interactive: true,
                title: '<img src="styles/legend/2023_DTI_12.png" /> 2023_DTI'
            });
var format_2022_DTI_13 = new ol.format.GeoJSON();
var features_2022_DTI_13 = format_2022_DTI_13.readFeatures(json_2022_DTI_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2022_DTI_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2022_DTI_13.addFeatures(features_2022_DTI_13);
var lyr_2022_DTI_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2022_DTI_13, 
                style: style_2022_DTI_13,
                popuplayertitle: '2022_DTI',
                interactive: true,
                title: '<img src="styles/legend/2022_DTI_13.png" /> 2022_DTI'
            });
var format_2021_DTI_14 = new ol.format.GeoJSON();
var features_2021_DTI_14 = format_2021_DTI_14.readFeatures(json_2021_DTI_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2021_DTI_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2021_DTI_14.addFeatures(features_2021_DTI_14);
var lyr_2021_DTI_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2021_DTI_14, 
                style: style_2021_DTI_14,
                popuplayertitle: '2021_DTI',
                interactive: true,
                title: '<img src="styles/legend/2021_DTI_14.png" /> 2021_DTI'
            });
var group_DTI = new ol.layer.Group({
                                layers: [lyr_2026_DTI_pl_3,lyr_2025_DTI_pl_4,lyr_2024_DTI_pl_5,lyr_2023_DTI_pl_6,lyr_2022_DTI_pl_7,lyr_2021_DTI_pl_8,lyr_2026_DTI_9,lyr_2025_DTI_10,lyr_2024_DTI_11,lyr_2023_DTI_12,lyr_2022_DTI_13,lyr_2021_DTI_14,],
                                fold: 'close',
                                title: 'DTI'});

lyr_ESPACOS_VERDES_TOTAIS_0.setVisible(true);lyr_1106_01_VIASRUAS_1.setVisible(true);lyr_1106_ESTUARIO_2.setVisible(true);lyr_2026_DTI_pl_3.setVisible(true);lyr_2025_DTI_pl_4.setVisible(true);lyr_2024_DTI_pl_5.setVisible(true);lyr_2023_DTI_pl_6.setVisible(true);lyr_2022_DTI_pl_7.setVisible(true);lyr_2021_DTI_pl_8.setVisible(true);lyr_2026_DTI_9.setVisible(true);lyr_2025_DTI_10.setVisible(true);lyr_2024_DTI_11.setVisible(true);lyr_2023_DTI_12.setVisible(true);lyr_2022_DTI_13.setVisible(true);lyr_2021_DTI_14.setVisible(true);
var layersList = [lyr_ESPACOS_VERDES_TOTAIS_0,lyr_1106_01_VIASRUAS_1,lyr_1106_ESTUARIO_2,group_DTI];
lyr_ESPACOS_VERDES_TOTAIS_0.set('fieldAliases', {'FID_Export': 'FID_Export', 'NOME': 'NOME', 'MORADA': 'MORADA', 'AREA_M2': 'AREA_M2', 'PERIMETRO': 'PERIMETRO', 'ESTADO': 'ESTADO', 'PARQ_JARD': 'PARQ_JARD', 'COD': 'COD', 'OBS': 'OBS', 'ANO_CONST': 'ANO_CONST', 'CONF_GPEV': 'CONF_GPEV', 'FID_L2EV_J': 'FID_L2EV_J', 'COD_SIG': 'COD_SIG', 'IDTIPO': 'IDTIPO', 'MORADA_1': 'MORADA_1', 'DESIGNACAO': 'DESIGNACAO', 'PERIMETR_1': 'PERIMETR_1', 'AREA_M2_1': 'AREA_M2_1', 'USR_ADD': 'USR_ADD', 'DTM_ADD': 'DTM_ADD', 'USR_UPD': 'USR_UPD', 'DTM_UPD': 'DTM_UPD', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_1106_01_VIASRUAS_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'R_TIPO': 'R_TIPO', 'MORADA': 'MORADA', 'COD_SIG': 'COD_SIG', 'IDTIPO': 'IDTIPO', 'COD_TROCO': 'COD_TROCO', 'ID': 'ID', 'FL': 'FL', 'TL': 'TL', 'FR': 'FR', 'TR': 'TR', 'SHAPE_LENG': 'SHAPE_LENG', 'NOME': 'NOME', 'DTM_ADD': 'DTM_ADD', 'USR_UPD': 'USR_UPD', 'USR_ADD': 'USR_ADD', 'DTM_UPD': 'DTM_UPD', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_1106_ESTUARIO_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOME': 'NOME', 'COD_SIG': 'COD_SIG', 'DTM_ADD': 'DTM_ADD', 'USR_ADD': 'USR_ADD', 'DTM_UPD': 'DTM_UPD', 'USR_UPD': 'USR_UPD', 'LEGISLACAO': 'LEGISLACAO', 'ACTIVO': 'ACTIVO', 'INFOPDM': 'INFOPDM', 'IDTIPO': 'IDTIPO', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_2026_DTI_pl_3.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'MORADA': 'MORADA', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', });
lyr_2025_DTI_pl_4.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'MORADA': 'MORADA', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', });
lyr_2024_DTI_pl_5.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'MORADA': 'MORADA', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', });
lyr_2023_DTI_pl_6.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Morada_1': 'Morada_1', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', });
lyr_2022_DTI_pl_7.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Morada_1': 'Morada_1', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', });
lyr_2021_DTI_pl_8.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'MORADA': 'MORADA', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'ID': 'ID', 'N': 'N', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'Estado': 'Estado', });
lyr_2026_DTI_9.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'MORADA': 'MORADA', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', 'ORIG_FID': 'ORIG_FID', });
lyr_2025_DTI_10.set('fieldAliases', {'COD_SIG': 'COD_SIG', 'DESIGNACAO': 'DESIGNACAO', 'MORADA': 'MORADA', 'FREGUESIA': 'FREGUESIA', 'AREA_M2': 'AREA_M2', 'N': 'N', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'ID': 'ID', 'ORIG_FID': 'ORIG_FID', });
lyr_2024_DTI_11.set('fieldAliases', {'ID': 'ID', 'N': 'N', 'Morada': 'Morada', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'COD_SIG': 'COD_SIG', });
lyr_2023_DTI_12.set('fieldAliases', {'ID': 'ID', 'N': 'N', 'Morada': 'Morada', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'COD_SIG': 'COD_SIG', });
lyr_2022_DTI_13.set('fieldAliases', {'ID': 'ID', 'N': 'N', 'Morada': 'Morada', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'F14': 'F14', 'COD_SIG': 'COD_SIG', });
lyr_2021_DTI_14.set('fieldAliases', {'ID': 'ID', 'N': 'N', 'Morada': 'Morada', 'Requerente': 'Requerente', 'Data_CML': 'Data_CML', 'Nome': 'Nome', 'Data_atrib': 'Data_atrib', 'N_Inf_tecn': 'N_Inf_tecn', 'Data_inf_t': 'Data_inf_t', 'N_despacho': 'N_despacho', 'Data_despa': 'Data_despa', 'N_not_emai': 'N_not_emai', 'Data_not_e': 'Data_not_e', 'Estado': 'Estado', 'COD_SIG': 'COD_SIG', });
lyr_ESPACOS_VERDES_TOTAIS_0.set('fieldImages', {'FID_Export': '', 'NOME': '', 'MORADA': '', 'AREA_M2': '', 'PERIMETRO': '', 'ESTADO': '', 'PARQ_JARD': '', 'COD': '', 'OBS': '', 'ANO_CONST': '', 'CONF_GPEV': '', 'FID_L2EV_J': '', 'COD_SIG': '', 'IDTIPO': '', 'MORADA_1': '', 'DESIGNACAO': '', 'PERIMETR_1': '', 'AREA_M2_1': '', 'USR_ADD': '', 'DTM_ADD': '', 'USR_UPD': '', 'DTM_UPD': '', 'SHAPE_AREA': '', 'SHAPE_LEN': '', });
lyr_1106_01_VIASRUAS_1.set('fieldImages', {'OBJECTID': '', 'OBJECTID_1': '', 'R_TIPO': '', 'MORADA': '', 'COD_SIG': '', 'IDTIPO': '', 'COD_TROCO': '', 'ID': '', 'FL': '', 'TL': '', 'FR': '', 'TR': '', 'SHAPE_LENG': '', 'NOME': '', 'DTM_ADD': '', 'USR_UPD': '', 'USR_ADD': '', 'DTM_UPD': '', 'SHAPE_LEN': '', });
lyr_1106_ESTUARIO_2.set('fieldImages', {'OBJECTID': '', 'NOME': '', 'COD_SIG': '', 'DTM_ADD': '', 'USR_ADD': '', 'DTM_UPD': '', 'USR_UPD': '', 'LEGISLACAO': '', 'ACTIVO': '', 'INFOPDM': '', 'IDTIPO': '', 'SHAPE_AREA': '', 'SHAPE_LEN': '', });
lyr_2026_DTI_pl_3.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'MORADA': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', });
lyr_2025_DTI_pl_4.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'MORADA': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', });
lyr_2024_DTI_pl_5.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'MORADA': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', });
lyr_2023_DTI_pl_6.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Morada_1': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', });
lyr_2022_DTI_pl_7.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Morada_1': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', });
lyr_2021_DTI_pl_8.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'MORADA': '', 'FREGUESIA': '', 'AREA_M2': '', 'ID': '', 'N': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'Estado': '', });
lyr_2026_DTI_9.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'MORADA': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', 'ORIG_FID': '', });
lyr_2025_DTI_10.set('fieldImages', {'COD_SIG': '', 'DESIGNACAO': '', 'MORADA': '', 'FREGUESIA': '', 'AREA_M2': '', 'N': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'ID': '', 'ORIG_FID': '', });
lyr_2024_DTI_11.set('fieldImages', {'ID': '', 'N': '', 'Morada': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'COD_SIG': '', });
lyr_2023_DTI_12.set('fieldImages', {'ID': '', 'N': '', 'Morada': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'COD_SIG': '', });
lyr_2022_DTI_13.set('fieldImages', {'ID': '', 'N': '', 'Morada': '', 'Requerente': '', 'Data_CML': '', 'Nome': '', 'Data_atrib': '', 'N_Inf_tecn': '', 'Data_inf_t': '', 'N_despacho': '', 'Data_despa': '', 'N_not_emai': '', 'Data_not_e': '', 'F14': '', 'COD_SIG': '', });
lyr_2021_DTI_14.set('fieldImages', {'ID': 'TextEdit', 'N': 'TextEdit', 'Morada': 'TextEdit', 'Requerente': 'TextEdit', 'Data_CML': 'DateTime', 'Nome': 'TextEdit', 'Data_atrib': 'DateTime', 'N_Inf_tecn': 'TextEdit', 'Data_inf_t': 'DateTime', 'N_despacho': 'TextEdit', 'Data_despa': 'DateTime', 'N_not_emai': 'TextEdit', 'Data_not_e': 'DateTime', 'Estado': 'TextEdit', 'COD_SIG': 'TextEdit', });
lyr_ESPACOS_VERDES_TOTAIS_0.set('fieldLabels', {'FID_Export': 'no label', 'NOME': 'no label', 'MORADA': 'no label', 'AREA_M2': 'no label', 'PERIMETRO': 'no label', 'ESTADO': 'no label', 'PARQ_JARD': 'no label', 'COD': 'no label', 'OBS': 'no label', 'ANO_CONST': 'no label', 'CONF_GPEV': 'no label', 'FID_L2EV_J': 'no label', 'COD_SIG': 'no label', 'IDTIPO': 'no label', 'MORADA_1': 'no label', 'DESIGNACAO': 'no label', 'PERIMETR_1': 'no label', 'AREA_M2_1': 'no label', 'USR_ADD': 'no label', 'DTM_ADD': 'no label', 'USR_UPD': 'no label', 'DTM_UPD': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LEN': 'no label', });
lyr_1106_01_VIASRUAS_1.set('fieldLabels', {'OBJECTID': 'no label', 'OBJECTID_1': 'no label', 'R_TIPO': 'no label', 'MORADA': 'no label', 'COD_SIG': 'no label', 'IDTIPO': 'no label', 'COD_TROCO': 'no label', 'ID': 'no label', 'FL': 'no label', 'TL': 'no label', 'FR': 'no label', 'TR': 'no label', 'SHAPE_LENG': 'no label', 'NOME': 'no label', 'DTM_ADD': 'no label', 'USR_UPD': 'no label', 'USR_ADD': 'no label', 'DTM_UPD': 'no label', 'SHAPE_LEN': 'no label', });
lyr_1106_ESTUARIO_2.set('fieldLabels', {'OBJECTID': 'no label', 'NOME': 'no label', 'COD_SIG': 'no label', 'DTM_ADD': 'no label', 'USR_ADD': 'no label', 'DTM_UPD': 'no label', 'USR_UPD': 'no label', 'LEGISLACAO': 'no label', 'ACTIVO': 'no label', 'INFOPDM': 'no label', 'IDTIPO': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LEN': 'no label', });
lyr_2026_DTI_pl_3.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'MORADA': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', });
lyr_2025_DTI_pl_4.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'MORADA': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', });
lyr_2024_DTI_pl_5.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'MORADA': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', });
lyr_2023_DTI_pl_6.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Morada_1': 'no label', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', });
lyr_2022_DTI_pl_7.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Morada_1': 'no label', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', });
lyr_2021_DTI_pl_8.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'MORADA': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'ID': 'no label', 'N': 'inline label - visible with data', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'Estado': 'no label', });
lyr_2026_DTI_9.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'MORADA': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', 'ORIG_FID': 'no label', });
lyr_2025_DTI_10.set('fieldLabels', {'COD_SIG': 'no label', 'DESIGNACAO': 'no label', 'MORADA': 'no label', 'FREGUESIA': 'no label', 'AREA_M2': 'no label', 'N': 'inline label - visible with data', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'ID': 'no label', 'ORIG_FID': 'no label', });
lyr_2024_DTI_11.set('fieldLabels', {'ID': 'no label', 'N': 'inline label - visible with data', 'Morada': 'no label', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'COD_SIG': 'no label', });
lyr_2023_DTI_12.set('fieldLabels', {'ID': 'no label', 'N': 'inline label - visible with data', 'Morada': 'no label', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'COD_SIG': 'no label', });
lyr_2022_DTI_13.set('fieldLabels', {'ID': 'no label', 'N': 'inline label - visible with data', 'Morada': 'no label', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'F14': 'no label', 'COD_SIG': 'no label', });
lyr_2021_DTI_14.set('fieldLabels', {'ID': 'no label', 'N': 'inline label - visible with data', 'Morada': 'no label', 'Requerente': 'no label', 'Data_CML': 'no label', 'Nome': 'no label', 'Data_atrib': 'no label', 'N_Inf_tecn': 'no label', 'Data_inf_t': 'no label', 'N_despacho': 'no label', 'Data_despa': 'no label', 'N_not_emai': 'no label', 'Data_not_e': 'no label', 'Estado': 'no label', 'COD_SIG': 'no label', });
lyr_2021_DTI_14.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});