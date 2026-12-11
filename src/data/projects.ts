import { profile } from './profile'

export const categories = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Data Analytics', 'NLP', 'Generative AI'] as const

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

interface ArchitectureNode {
  title: string
  detail: string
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
  architecture?: {
    flow: ArchitectureNode[]
    services: ArchitectureNode[]
  }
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
    description: 'A live used-car valuation workspace with explainable price predictions and buying tools.',
    detailedDescription: 'PRICE-PILOT uses the original Random Forest model to estimate used-car prices in Indian rupees. Drivers can sign in to save vehicles and revisit their prediction history. Guest mode still includes price predictions, SHAP explanations, PDF reports, comparisons, recommendations, historical market analytics, and financial calculators.',
    technologies: ['React', 'FastAPI', 'Scikit-learn', 'SHAP', 'Gemma 4', 'Supabase', 'PostgreSQL', 'Vercel', 'GitHub Actions'],
    highlights: ['Guest mode and accounts', 'SHAP explanations'],
    githubUrl: profile.github + '/PRICE-PILOT',
    liveDemoUrl: 'https://price-pilot-2.vercel.app/',
    documentationUrl: profile.github + '/PRICE-PILOT/blob/main/docs/DEPLOYMENT.md',
    featured: true, status: 'Live · Guest mode and accounts', artwork: 'signal',
    workflow: ['Vehicle details', 'Original feature preprocessing', 'Random Forest valuation', 'SHAP explanation'],
    architecture: {
      flow: [
        { title: 'React on Vercel', detail: 'The workspace provides guest valuations and a signed-in vehicle history.' },
        { title: 'FastAPI on Vercel', detail: 'Same-origin Python Functions handle account sessions, validate requests, and generate PDFs.' },
        { title: 'Scikit-learn and SHAP', detail: 'The original Random Forest estimates prices. Tree SHAP explains individual estimates.' },
      ],
      services: [
        { title: 'GitHub Actions', detail: 'Build, API, and browser smoke tests verify the deployment.' },
        { title: 'Supabase PostgreSQL', detail: 'The production database stores accounts, saved vehicles, and prediction history.' },
        { title: 'Gemma 4', detail: 'FastAPI calls the hosted model for signed-in chat and runs validated calculations in the application.' },
      ],
    },
    screenshots: [
      {
        src: '/images/projects/price-pilot/dashboard.jpg',
        alt: 'Live PRICE-PILOT guest dashboard with quick valuation fields and a historical market chart',
        caption: 'Guest dashboard with the valuation form and historical market snapshot.',
        width: 1440,
        height: 1000,
      },
      {
        src: '/images/projects/price-pilot/valuation-shap.jpg',
        alt: 'Live Creta valuation of ₹9,30,180 with Tree SHAP contributions and a Download PDF button',
        caption: 'Sample Creta valuation with Tree SHAP contributions and PDF export.',
        width: 1440,
        height: 1000,
      },
      {
        src: '/images/projects/price-pilot/market-analytics.jpg',
        alt: 'Live market insights with historical CarDekho vehicle counts, filters, and price and fuel charts',
        caption: 'Market insights from the historical CarDekho dataset.',
        width: 1440,
        height: 1000,
      },
    ],
    sections: [
      { title: 'Price prediction', text: 'Vehicle details such as model, age, distance, fuel type, and transmission go through the original preprocessing pipeline before the scikit-learn Random Forest estimates a selling price. The app uses historical CarDekho used-car records.' },
      { title: 'Explanations & valuation reports', text: 'Tree SHAP shows how individual features shift the estimate from the model baseline. The report displays the valuation, specifications, and explanation, and is available as a PDF.' },
      { title: 'Comparison & buying tools', text: 'Compare vehicles side by side, find recommendations by budget and preferences, and explore historical prices and fuel distributions. The financial calculators estimate loan payments and total ownership cost.' },
      { title: 'Availability & next steps', text: 'You can sign in to save vehicles and revisit your prediction history, or run a valuation as a guest without creating an account. The signed-in Gemma 4 buying assistant can run loan calculations. The depreciation scenario uses the original price model to estimate how age and mileage affect resale value. Time-aware resale forecasting, damage detection, and calibrated prediction intervals are under development.' },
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
