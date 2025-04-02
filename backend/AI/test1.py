import pickle  # or any other method you used to load your model
import logging

# Initialize logging for better insight into the process
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load your trained model (assuming it's stored as a .pkl file)
try:
    with open('trained_model.pkl', 'rb') as model_file:
        model = pickle.load(model_file)
    logger.info("Model loaded successfully.")
except Exception as e:
    logger.error(f"Error loading model: {str(e)}")
    raise

# Check if the model has the 'feature_names_in_' attribute
try:
    expected_features = model.feature_names_in_  # This contains the features the model expects
    logger.info(f"Model expects the following features: {expected_features}")
except AttributeError:
    logger.error("The model does not have the 'feature_names_in_' attribute. Check the model type.")
    expected_features = None

# If the model has 'feature_names_in_' attribute, print the expected features
if expected_features is not None:
    print("Model Expected Features:")
    print(expected_features)
