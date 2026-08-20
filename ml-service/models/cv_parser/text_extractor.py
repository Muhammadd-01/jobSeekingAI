import fitz
import docx
import io
import re

class TextExtractor:
    def _normalize_text(self, text: str) -> str:
        # Normalize whitespace and newlines
        text = re.sub(r'\r\n', '\n', text)
        text = re.sub(r'\n{3,}', '\n\n', text)
        text = re.sub(r'[ \t]+', ' ', text)
        return text.strip()

    def extract_from_pdf(self, file_bytes: bytes) -> str:
        try:
            pdf_document = fitz.open(stream=file_bytes, filetype="pdf")
            text = ""
            for page in pdf_document:
                text += page.get_text() + "\n"
            pdf_document.close()
            return self._normalize_text(text)
        except Exception as e:
            raise ValueError(f"Error extracting text from PDF: {e}")

    def extract_from_docx(self, file_bytes: bytes) -> str:
        try:
            doc = docx.Document(io.BytesIO(file_bytes))
            text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
            return self._normalize_text(text)
        except Exception as e:
            raise ValueError(f"Error extracting text from DOCX: {e}")

    def extract_from_txt(self, file_bytes: bytes) -> str:
        try:
            text = file_bytes.decode('utf-8')
            return self._normalize_text(text)
        except UnicodeDecodeError:
            # Fallback to latin-1
            text = file_bytes.decode('latin-1')
            return self._normalize_text(text)
        except Exception as e:
            raise ValueError(f"Error extracting text from TXT: {e}")

    def extract(self, file_bytes: bytes, file_type: str) -> str:
        mime_type = file_type.lower()
        if 'pdf' in mime_type:
            return self.extract_from_pdf(file_bytes)
        elif 'document' in mime_type or 'docx' in mime_type:
            return self.extract_from_docx(file_bytes)
        elif 'text' in mime_type or 'txt' in mime_type:
            return self.extract_from_txt(file_bytes)
        else:
            raise ValueError(f"Unsupported file type: {file_type}")
