import urllib.request
import os

urls = {
    "API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv": "https://raw.githubusercontent.com/Prodigy-InfoTech/data-science-datasets/main/Task%201/API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv",
    "Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv": "https://raw.githubusercontent.com/Prodigy-InfoTech/data-science-datasets/main/Task%201/Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv",
    "Metadata_Indicator_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv": "https://raw.githubusercontent.com/Prodigy-InfoTech/data-science-datasets/main/Task%201/Metadata_Indicator_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv",
    "README.md": "https://raw.githubusercontent.com/Prodigy-InfoTech/data-science-datasets/main/Task%201/README.md"
}

for name, url in urls.items():
    print(f"Downloading {name}...")
    try:
        urllib.request.urlretrieve(url, name)
        print(f"Successfully downloaded {name}")
    except Exception as e:
        print(f"Failed to download {name}: {e}")
