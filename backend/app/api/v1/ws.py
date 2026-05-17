from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter(tags=["websocket"])
clients: list[WebSocket] = []

@router.websocket("/ws/notifications")
async def notifications(websocket: WebSocket):
    await websocket.accept()
    clients.append(websocket)
    try:
        await websocket.send_json({"type": "connected", "message": "Live notifications enabled"})
        while True:
            data = await websocket.receive_text()
            await websocket.send_json({"type": "echo", "message": data})
    except WebSocketDisconnect:
        clients.remove(websocket)
