def get_resource_title(
    workspace_id: str,
    source_id: str
):

    workspace = get_workspace(
        workspace_id
    )

    for resource in workspace["resources"]:

        if resource["source_id"] == source_id:
            return resource["title"]

    return source_id