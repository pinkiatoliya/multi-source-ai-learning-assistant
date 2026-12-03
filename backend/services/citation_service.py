def format_timestamp(seconds: float):

    total_seconds = int(seconds)

    minutes = total_seconds // 60

    remaining_seconds = total_seconds % 60

    return (
        f"{minutes:02d}:"
        f"{remaining_seconds:02d}"
    )
def build_citations(docs, video_id):

    citations = []

    for doc in docs:

        start = int(doc.metadata["start"])

        # duration = int(doc.metadata["duration"])

        end = int(doc.metadata['end'])

        citations.append({
            "source_type": "youtube",
            "source_id": video_id,
            "start": start,
            "end": end,
            "timestamp":
                format_timestamp(start),
            
             "url":
                f"https://www.youtube.com/watch?v={video_id}&t={start}s"
        })

    return citations

def build_pdf_citations(docs, pdf_id):

    citations = []

    seen_pages = set()

    for doc in docs:

        page = doc.metadata["page"]

        if page in seen_pages:
            continue

        seen_pages.add(page)

        citations.append({
            "source_type": "pdf",
            "source_id": pdf_id,
            "page": page
        })

    return citations

def build_workspace_citations(docs):

    citations = []
    seen = set()

    for doc in docs:

        metadata = doc.metadata

        source_type = metadata.get("source_type")

        if source_type == "pdf":

            key = (
                source_type,
                metadata.get("source_id"),
                metadata.get("page")
            )

            if key in seen:
                continue

            seen.add(key)

            citations.append({
                "source_type": "pdf",
                "source_id": metadata.get("source_id"),
                "page": metadata.get("page")
            })

        elif source_type == "youtube":

            key = (
                source_type,
                metadata.get("source_id"),
                metadata.get("start")
            )

            if key in seen:
                continue

            seen.add(key)

            citations.append({
                "source_type": "youtube",
                "source_id": metadata.get("source_id"),
                "clip_start": format_timestamp(metadata.get("start")),
                "clip_end": format_timestamp(metadata.get("end")),
                "start_seconds": int(metadata.get("start")),
                "end_seconds": int(metadata.get("end")),
                "url":f"https://www.youtube.com/watch?v={ metadata.get("source_id")}&t={metadata.get("start")}s"
            })

    return citations