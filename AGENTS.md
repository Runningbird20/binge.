

---

# Amazon Devices Platform Context


# amazon_devices_get_started.md
## Read this first
After the availability check below passes, and before ANY request, call `read_document(document_uri: "amazon_devices_get_started_full.md")`. Follow it in full, in order. Its Session Setup is mandatory.

## ADBT MCP Availability (HARD STOP for porting)

Confirm that `list_documents`, `read_document` and `verify_workflow` from the `amazon-devices-buildertools-mcp` server are in your tool list. A tool that your client lists by name but has not loaded yet counts as present, for example a tool deferred behind tool search. Load it and continue. If the load finds no such tool, the tool is missing. A result that starts with `VERIFICATION_REQUIRED:` is not MCP loss: make the call it names, fix what that call reports, then retry.
If any of them is missing, or a call to one of them fails with a transport, connection or timeout error again after one retry:

- **Port or migration request** (porting a TV app to Vega, the `port_tv_app_to_vega` workflow, or the `amazon-devices-vega-app-migration` skill): do not start or resume porting. Show the message below, then end the turn.
- **Any other request**: this section does not apply. Do the work as usual.

```text
STOP: the Amazon Devices Builder Tools MCP is not available, so porting will not continue.
I cannot reach the server amazon-devices-buildertools-mcp, or it lacks list_documents, read_document or verify_workflow. I will not replace its workflow documents with local files or guesses.
Claude Code: run /mcp, select amazon-devices-buildertools-mcp, then select Reconnect.
Other clients: enable or restart the server named amazon-devices-buildertools-mcp in the client MCP settings. Check that it is not registered under a plugin or the old name vega-devtools-mcp.
Then reply "continue". Port progress is in .migration-checkpoint.json.
If it is not installed, run: npx -y @amazon-devices/amazon-devices-buildertools-mcp@latest init-context
```

**Document Version**: 11.0.0
**Last Updated**: Nov 17, 2026
**Purpose**: AI Agent Implementation Guide for Amazon Devices app development

---
