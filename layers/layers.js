ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([67.761570, 10.995396, 98.378957, 30.541736]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1 = new ol.format.GeoJSON();
var features_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1 = format_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.readFeatures(json_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.addFeatures(features_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1);
var lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1, 
                style: style_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1,
                popuplayertitle: 'India Earthquake-Tsunami Risk Assessment Dataset (2000-2025)',
                interactive: true,
    title: 'India Earthquake-Tsunami Risk Assessment Dataset (2000-2025)<br />\
    <img src="styles/legend/IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1_0.png" /> 4.5 - 6<br />\
    <img src="styles/legend/IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1_1.png" /> 6 - 6.3<br />\
    <img src="styles/legend/IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1_2.png" /> 6.3 - 6.8<br />\
    <img src="styles/legend/IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1_3.png" /> 6.8 - 7.3<br />\
    <img src="styles/legend/IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1_4.png" /> 7.3 - 9.1<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1];
lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.set('fieldAliases', {'event_id': 'event_id', 'year': 'year', 'month': 'month', 'day': 'day', 'latitude': 'latitude', 'longitude': 'longitude', 'location': 'location', 'region': 'region', 'magnitude': 'magnitude', 'depth_km': 'depth_km', 'earthquake_type': 'earthquake_type', 'fault_type': 'fault_type', 'tsunami_generated': 'tsunami_generated', 'tsunami_height_m': 'tsunami_height_m', 'tsunami_intensity': 'tsunami_intensity', 'flood_risk_index': 'flood_risk_index', 'population_density': 'population_density', 'seismic_zone': 'seismic_zone', 'building_vulnerability': 'building_vulnerability', 'economic_risk': 'economic_risk', 'casualties': 'casualties', 'infrastructure_damage_million_usd': 'infrastructure_damage_million_usd', 'ocean_proximity_km': 'ocean_proximity_km', 'plate_boundary_type': 'plate_boundary_type', 'auxiliary_storage_diagram_show': 'auxiliary_storage_diagram_show', 'magnitude_num': 'magnitude_num', });
lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.set('fieldImages', {'event_id': 'TextEdit', 'year': 'TextEdit', 'month': 'TextEdit', 'day': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'location': 'TextEdit', 'region': 'TextEdit', 'magnitude': 'TextEdit', 'depth_km': 'TextEdit', 'earthquake_type': 'TextEdit', 'fault_type': 'TextEdit', 'tsunami_generated': 'TextEdit', 'tsunami_height_m': 'TextEdit', 'tsunami_intensity': 'TextEdit', 'flood_risk_index': 'TextEdit', 'population_density': 'TextEdit', 'seismic_zone': 'TextEdit', 'building_vulnerability': 'TextEdit', 'economic_risk': 'TextEdit', 'casualties': 'TextEdit', 'infrastructure_damage_million_usd': 'TextEdit', 'ocean_proximity_km': 'TextEdit', 'plate_boundary_type': 'TextEdit', 'auxiliary_storage_diagram_show': 'Range', 'magnitude_num': 'TextEdit', });
lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.set('fieldLabels', {'event_id': 'inline label - visible with data', 'year': 'inline label - visible with data', 'month': 'inline label - visible with data', 'day': 'inline label - visible with data', 'latitude': 'inline label - visible with data', 'longitude': 'inline label - visible with data', 'location': 'inline label - visible with data', 'region': 'inline label - visible with data', 'magnitude': 'inline label - visible with data', 'depth_km': 'inline label - visible with data', 'earthquake_type': 'inline label - visible with data', 'fault_type': 'inline label - visible with data', 'tsunami_generated': 'inline label - visible with data', 'tsunami_height_m': 'inline label - visible with data', 'tsunami_intensity': 'inline label - visible with data', 'flood_risk_index': 'inline label - visible with data', 'population_density': 'inline label - visible with data', 'seismic_zone': 'inline label - visible with data', 'building_vulnerability': 'inline label - visible with data', 'economic_risk': 'inline label - visible with data', 'casualties': 'inline label - visible with data', 'infrastructure_damage_million_usd': 'inline label - visible with data', 'ocean_proximity_km': 'inline label - visible with data', 'plate_boundary_type': 'inline label - visible with data', 'auxiliary_storage_diagram_show': 'no label', 'magnitude_num': 'inline label - visible with data', });
lyr_IndiaEarthquakeTsunamiRiskAssessmentDataset20002025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});