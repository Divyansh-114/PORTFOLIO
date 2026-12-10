import { profile } from './profile'

export const categories = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Data Analytics', 'NLP', 'Generative AI'] as const

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
}

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  detailedDescription: string
  category: string
  filters: readonly (typeof categories)[number][]
  technologies: string[]
  highlights: string[]
  githubUrl: string
  liveDemoUrl: string
  liveDemoAvailable?: boolean
  notebookUrl: string
  videoDemoUrl: string
  documentationUrl: string
  thumbnail: string
  screenshots: ProjectImage[]
  achievements: string[]
  modelMetrics: { label: string; value: string; sourceUrl?: string }[]
  evaluationFigures: ProjectImage[]
  inferenceExamples: (ProjectImage & { prediction: string; confidence?: string })[]
  architectureFigure?: ProjectImage
  featured: boolean
  status: string
  artwork: 'vision' | 'field' | 'signal' | 'language' | 'regression' | 'binary' | 'network'
  workflow: string[]
  sections: { title: string; text: string }[]
}

// TODO: Override each empty URL with the verified link in its project entry.
// Add image files under public/images/projects and reference them with /images/projects/... paths.
// Populate modelMetrics, evaluationFigures and inferenceExamples with verified results only.
const pendingAssets = {
  githubUrl: '', liveDemoUrl: '', notebookUrl: '', videoDemoUrl: '', documentationUrl: '',
  thumbnail: '', screenshots: [], achievements: [], modelMetrics: [], evaluationFigures: [], inferenceExamples: [],
}

export const projects: Project[] = [
  {
    ...pendingAssets,
    id: 'plant-disease', slug: 'plant-disease-detection',
    title: 'Plant Disease Classification', category: 'Computer Vision',
    filters: ['Computer Vision', 'Deep Learning'],
    description: 'A multiclass vision system for identifying plant diseases from leaf images using transfer learning.',
    detailedDescription: 'This project uses leaf photographs to classify plant diseases across 38 PlantVillage categories. It covers image preparation, CNN-based transfer learning, evaluation, and image-based inference.',
    technologies: ['TensorFlow', 'Keras', 'Python', 'Transfer Learning', 'CNNs', 'Google Colab', 'NumPy', 'Matplotlib'],
    highlights: ['38 categories', '224 × 224 input'],
    githubUrl: profile.github + '/MACHINE_LEARNING_MODELS',
    notebookUrl: profile.github + '/MACHINE_LEARNING_MODELS/blob/main/Plant_Diseases.ipynb',
    featured: true, status: 'Notebook project', artwork: 'vision',
    workflow: ['Leaf image', '224 × 224 preprocessing', 'CNN feature extraction', '38-class prediction'],
    sections: [
      { title: 'Problem & objective', text: 'Visual symptoms can look similar across plant species and diseases. The objective is to map a leaf photograph to one of the supported categories for a repeatable image classification workflow.' },
      { title: 'Dataset', text: 'PlantVillage provides the labeled leaf images for 38 categories. Preparing the inputs at 224 × 224 gives the model a consistent spatial resolution.' },
      { title: 'Training methodology', text: 'Transfer learning uses a convolutional feature extractor as the starting point. Data augmentation varies the training inputs, and the classifier maps extracted features to the plant disease categories.' },
      { title: 'Evaluation approach', text: 'Training and validation curves can reveal divergence during training. A confusion matrix helps identify categories the model mixes up, and labeled inference examples can show how scores vary across inputs.' },
      { title: 'Development challenges & next steps', text: 'Lighting, backgrounds and camera framing in field photographs can differ from the dataset. A separate field-image evaluation would help measure this generalization gap.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'agrisense', slug: 'agrisense',
    title: 'AGRISENSE', category: 'Applied AI',
    filters: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Data Analytics'],
    description: 'An agricultural advisory platform for crop recommendations, leaf image analysis and farm decision support.',
    detailedDescription: 'AGRISENSE brings crop recommendations and plant disease classification into a farmer-oriented advisory experience. The project advanced through PSIT’s Smart India Hackathon internal selection and reached the College Tech Expo grand finale.',
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Flask', 'React', 'Pandas', 'Data Visualization'],
    highlights: ['Crop recommendations', 'Leaf image analysis'],
    achievements: ['Top 50 · Smart India Hackathon college-level internal selection', 'Grand Finalist · College Tech Expo'],
    featured: true, status: 'Hackathon project', artwork: 'field',
    workflow: ['Crop inputs or leaf image', 'Flask API', 'Recommendation or image model', 'React advisory interface'],
    sections: [
      { title: 'Problem & objective', text: 'Crop selection and early disease recognition involve different kinds of evidence. AGRISENSE aims to make both tasks accessible from one advisory interface for farmers.' },
      { title: 'Core workflows', text: 'The project centers on two model workflows. Tabular preprocessing prepares crop inputs for a scikit-learn recommendation model. Image preprocessing prepares leaf photographs for the TensorFlow classification workflow.' },
      { title: 'Application architecture', text: 'The Flask application connects the Python model workflows with the React advisory interface. Pandas supports processing tabular data, and visualizations help present relevant inputs and recommendations.' },
      { title: 'Planned extensions', text: 'Weather insights, agricultural market information and AI-powered assistance are planned extensions. Each would need its own reliable source and a way to communicate freshness and uncertainty.' },
      { title: 'Potential impact & challenges', text: 'Combining advisory tools could reduce the effort required to find relevant information. The platform would need testing with varied farm inputs, localized language and field photographs before broad use.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'price-pilot', slug: 'price-pilot',
    title: 'PRICE-PILOT', category: 'Predictive Analytics',
    filters: ['Machine Learning', 'Data Analytics'],
    description: 'An end-to-end machine learning application that estimates used car prices from vehicle characteristics.',
    detailedDescription: 'PRICE-PILOT connects a Random Forest regression model to a FastAPI service and a responsive React application. The project takes a price estimation workflow from historical data to a web interface.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'FastAPI', 'React', 'Vite', 'Render', 'Vercel'],
    highlights: ['Random Forest regression', 'FastAPI serving'],
    githubUrl: profile.github + '/PRICE-PILOT',
    liveDemoUrl: 'https://price-pilot-chi.vercel.app/',
    liveDemoAvailable: false, // TODO: Enable after restoring or replacing the deployment
    featured: true, status: 'Full-stack application', artwork: 'signal',
    workflow: ['Vehicle characteristics', 'Feature preprocessing', 'Random Forest regressor', 'Price estimate'],
    sections: [
      { title: 'Problem & objective', text: 'Prices for used vehicles vary with their characteristics and the historical market. The application aims to estimate a price from vehicle inputs in a repeatable way.' },
      { title: 'Dataset & features', text: 'Historical used-car records supply vehicle characteristics as inputs and price as the regression target. Preprocessing prepares the vehicle attributes for the features used by the model.' },
      { title: 'Model development', text: 'The Random Forest regressor combines the predictions of multiple decision trees. A held-out evaluation can use R² alongside price-unit error measures such as MAE to assess practical usefulness.' },
      { title: 'Serving & deployment', text: 'The React and Vite frontend sends vehicle details to a FastAPI prediction endpoint over REST. The deployment used Vercel for the frontend and Render for the Python service.' },
      { title: 'Development challenges & next steps', text: 'The API inputs need to stay aligned with the training pipeline. Monitoring errors by vehicle segment and retraining on newer data would help assess changing market conditions.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'sentiment-analysis', slug: 'sentiment-analysis',
    title: 'IMDb Sentiment Analysis', category: 'Natural Language Processing',
    filters: ['NLP', 'Deep Learning'],
    description: 'A recurrent neural network that classifies movie review sentiment through a Streamlit interface.',
    detailedDescription: 'This project uses tokenized IMDb movie reviews to train a recurrent model for sentiment classification. A Streamlit interface connects review input to the trained prediction pipeline.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'Simple RNN', 'Word Embeddings', 'Streamlit'],
    highlights: ['Word embeddings', 'Simple RNN'],
    featured: false, status: 'Project', artwork: 'language',
    workflow: ['Movie review', 'Tokenization', 'Embedding and Simple RNN', 'Sentiment prediction'],
    sections: [
      { title: 'Problem & objective', text: 'Movie reviews express positive and negative opinions in many forms. The objective is to classify sentiment from the sequence of words in a review.' },
      { title: 'Text preprocessing', text: 'Tokenization converts raw review text to numeric sequences. An embedding layer represents tokens in a trainable vector space for the recurrent model.' },
      { title: 'Training & inference', text: 'A Simple RNN accumulates information across the embedded sequence to predict sentiment. The Streamlit application uses the same preprocessing flow when accepting new review text.' },
      { title: 'Evaluation & next steps', text: 'Held-out reviews and examples with negation, mixed sentiment or unusual length help assess errors. Comparing with an LSTM or a simpler baseline would show which cases benefit from recurrent modeling.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'student-performance', slug: 'student-performance',
    title: 'Student Performance Prediction', category: 'Machine Learning',
    filters: ['Machine Learning', 'Data Analytics'],
    description: 'An end-to-end regression pipeline for estimating academic performance from relevant inputs.',
    detailedDescription: 'This application connects data ingestion, feature transformation, regression model training and a Flask prediction workflow for student performance.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Flask', 'Regression Models'],
    highlights: ['Feature pipeline', 'Flask application'],
    featured: false, status: 'Project', artwork: 'regression',
    workflow: ['Input data', 'Feature transformation', 'Regression model', 'Flask prediction'],
    sections: [
      { title: 'Problem & objective', text: 'The project explores how input characteristics relate to an academic performance target and packages the resulting prediction workflow into an application.' },
      { title: 'Data & model pipeline', text: 'Data ingestion is followed by transformation and feature preprocessing. Regression models learn the relationship between the resulting features and the target.' },
      { title: 'Evaluation & delivery', text: 'Evaluation on held-out data estimates how well the model generalizes. The Flask application submits new inputs to the prediction pipeline, where the same transformations need to run at inference time.' },
      { title: 'Development challenges & next steps', text: 'A useful next step is checking for target leakage and comparing prediction error across relevant groups before considering real education decisions.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'dogs-vs-cats', slug: 'dogs-vs-cats',
    title: 'Dogs vs. Cats Classification', category: 'Computer Vision',
    filters: ['Computer Vision', 'Deep Learning'],
    description: 'A convolutional neural network that distinguishes dog and cat images.',
    detailedDescription: 'This binary image classification project uses a convolutional neural network and experiments with regularization and augmentation to improve generalization.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Batch Normalization', 'Dropout', 'Data Augmentation'],
    highlights: ['Binary classification', 'CNN regularization'],
    featured: false, status: 'Project', artwork: 'binary',
    workflow: ['Image input', 'Preprocessing', 'CNN feature extraction', 'Binary class'],
    sections: [
      { title: 'Problem & objective', text: 'Distinguish between photos of cats and dogs while handling variations in pose, background, framing and lighting.' },
      { title: 'Architecture & methodology', text: 'Image preprocessing prepares consistent inputs. Convolutional layers extract spatial features that the final classifier uses to distinguish two classes.' },
      { title: 'Training challenges', text: 'Augmentation varies the examples seen during training, dropout regularizes the model and batch normalization helps stabilize intermediate activations. Validation trends can guide changes when training and validation behavior diverge.' },
      { title: 'Evaluation & next steps', text: 'Review the types of images the classifier gets wrong and compare training settings with a consistent validation split before choosing an optimized model.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'churn-prediction', slug: 'churn-prediction',
    title: 'Customer Churn Prediction', category: 'Predictive Analytics',
    filters: ['Deep Learning', 'Machine Learning'],
    description: 'An artificial neural network project focused on predicting customer churn.',
    detailedDescription: 'This project predicts customer churn with a TensorFlow model trained on the repository’s Churn_Modelling.csv data. A Streamlit interface reuses the preprocessing artifacts to generate predictions from new customer inputs.',
    technologies: ['TensorFlow', 'Keras', 'Pandas', 'Scikit-learn', 'Streamlit', 'Artificial Neural Networks'],
    highlights: ['Binary classification', 'Streamlit inference'],
    githubUrl: profile.github + '/CHURN-PREDICTION-USING-ANN',
    featured: false, status: 'Project', artwork: 'network',
    workflow: ['Customer features', 'Encode and scale', 'Dense neural network', 'Churn probability'],
    sections: [
      { title: 'Problem & objective', text: 'Predicting churn is a classification problem motivated by the need to understand attrition risk in a customer base.' },
      { title: 'Data & preprocessing', text: 'The source notebook uses label encoding for gender and one-hot encoding for geography. It reserves 20% for testing and fits a StandardScaler on the training features, then applies the scaler to the test data.' },
      { title: 'Model architecture', text: 'The Keras Sequential model uses two ReLU dense layers with 64 and 32 units, followed by a one-unit sigmoid output. It trains with binary cross-entropy and uses early stopping on validation loss.' },
      { title: 'Application', text: 'The Streamlit app loads the trained model and saved encoders and scaler. It transforms inputs into the expected feature representation before predicting churn.' },
      { title: 'Evaluation & next steps', text: 'Precision and recall can help assess the trade-offs of using churn predictions to guide outreach. A baseline and a check for class imbalance would put these measures in context.' },
    ],
  },
]
