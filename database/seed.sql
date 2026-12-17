USE thunderiq;
INSERT INTO data_sources (name, kind) VALUES ('IMD Doppler radar','radar'),('INSAT / MOSDAC satellite','satellite'),('Lightning detection network','lightning'),('NWP model output','nwp');
INSERT INTO model_versions (name, version, trained, notes) VALUES ('rule-baseline','0.1-demo',FALSE,'Weighted-rule demonstration baseline; not trained');
INSERT INTO locations (name, state, lat, lon) VALUES ('Jaipur','Rajasthan',26.91,75.79),('Ahmedabad','Gujarat',23.02,72.57),('Mumbai','Maharashtra',19.08,72.88),('New Delhi','Delhi',28.61,77.21),('Lucknow','Uttar Pradesh',26.85,80.95),('Patna','Bihar',25.59,85.14);
