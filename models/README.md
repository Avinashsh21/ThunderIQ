# Models
No trained model exists yet. `backend/app/ml/baseline.py` is a transparent weighted-rule baseline (version `0.1-demo`).

Planned components (not implemented): CNN feature extractor for radar/satellite, ConvLSTM for spatiotemporal nowcasting,
XGBoost/Random Forest risk classifier, optical-flow storm motion, multimodal fusion. Trained weights would be stored here
and registered in the `model_versions` table. Confidence is only reported once a model is calibrated on verified data;
the feedback endpoint `POST /api/nowcast/feedback` collects the verification labels needed for that.
