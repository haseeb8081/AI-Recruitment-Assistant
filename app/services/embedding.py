from sentence_transformers import SentenceTransformer
import os

os.environ["TOKENIZERS_PARALLELISM"] = "false"
os.environ["HF_HUB_DISABLE_PROGRESS_BARS"] = "1"
model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)
def get_embedding(text):

    return model.encode(
        text,
        convert_to_tensor=True
    )