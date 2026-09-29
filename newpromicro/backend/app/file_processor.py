import csv
import io
from typing import List, Dict, Any

class FileProcessor:
    @staticmethod
    def parse_csv(file_bytes: bytes) -> List[Dict[str, Any]]:
        """
        Parses CSV content into a list of row dictionaries.
        """
        try:
            text = file_bytes.decode("utf-8-sig")
            reader = csv.DictReader(io.StringIO(text))
            return [row for row in reader]
        except Exception as e:
            print("CSV parsing error:", e)
            return []

    @staticmethod
    def parse_txt(file_bytes: bytes) -> str:
        """
        Parses raw text content.
        """
        try:
            return file_bytes.decode("utf-8")
        except Exception:
            return file_bytes.decode("latin-1", errors="ignore")

    @staticmethod
    def parse_pdf(file_bytes: bytes) -> str:
        """
        Parses PDF file bytes if PyPDF2/pypdf is installed, otherwise falls back to text extraction.
        """
        try:
            import pypdf
            reader = pypdf.PdfReader(io.BytesIO(file_bytes))
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
            return text
        except Exception:
            try:
                import PyPDF2
                reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
                text = ""
                for page in reader.pages:
                    text += page.extract_text() + "\n"
                return text
            except Exception:
                return file_bytes.decode("utf-8", errors="ignore")

    @staticmethod
    def parse_file(filename: str, file_bytes: bytes) -> Dict[str, Any]:
        """
        Unified entrypoint for file parsing based on extension.
        """
        ext = filename.split(".")[-1].lower() if "." in filename else ""
        
        if ext == "csv":
            rows = FileProcessor.parse_csv(file_bytes)
            return {
                "type": "csv",
                "record_count": len(rows),
                "data": rows,
                "text_content": f"CSV containing {len(rows)} records."
            }
        elif ext in ["pdf"]:
            text = FileProcessor.parse_pdf(file_bytes)
            return {
                "type": "pdf",
                "record_count": 1,
                "data": [],
                "text_content": text
            }
        else: # txt, doc, docx, log, etc.
            text = FileProcessor.parse_txt(file_bytes)
            return {
                "type": "txt",
                "record_count": 1,
                "data": [],
                "text_content": text
            }

file_processor = FileProcessor()
