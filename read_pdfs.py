import pypdf, sys, io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

pdfs = [
    ('bai1', r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\projects\bai1\bai_lam_1.pdf'),
    ('bai2', r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\projects\bai2\bai_lam_2.pdf'),
    ('bai3', r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\projects\bai3\bai_lam_3.pdf'),
    ('bai4', r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\projects\bai4\bai_lam_4.pdf'),
    ('bai5', r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\projects\bai5\bai_lam_5.pdf'),
    ('bai6', r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\projects\bai6\bai_lam_6.pdf'),
]

outfile = r'C:\Users\TRAN ANH\.gemini\antigravity\scratch\it-digital-portfolio\pdf_content.txt'

with open(outfile, 'w', encoding='utf-8') as f:
    for label, pdf_path in pdfs:
        f.write(f'=== {label.upper()} ===\n')
        try:
            reader = pypdf.PdfReader(pdf_path)
            text = ''
            for page in reader.pages[:6]:
                extracted = page.extract_text()
                if extracted:
                    text += extracted
            f.write(text[:5000])
        except Exception as e:
            f.write(f'ERROR: {e}')
        f.write('\n\n')

print('Done! Written to pdf_content.txt')
