from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json, xml.etree.ElementTree as ET
class Check(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for k,v in attrs:
            if k in ('src','href') and v:
                u=urlsplit(v)
                if not u.scheme and not u.netloc and u.path:
                    assert Path(u.path.lstrip('/')).exists(), v
Check().feed(Path('index.html').read_text())
json.loads(Path('manifest.webmanifest').read_text())
ET.parse('sitemap.xml')
print('Local references and metadata OK')
