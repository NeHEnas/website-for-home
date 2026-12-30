<?php
declare(strict_types=1);
require_once __DIR__ . '/auth.php';
requireAuth();
require_once __DIR__ . '/db.php';
$userId = (int)$_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET') {$stmt = $conn->prepare(
        'SELECT id, title, description, image, position
         FROM widgets
         WHERE user_id = ?
         ORDER BY position ASC, id ASC'
    );
    if (!$stmt) jsonResponse(500, ['error' => 'db_error']);
    $stmt->bind_param('i', $userId);
    $stmt->execute();
    $result = $stmt->get_result();
    $widgets = $result ? $result->fetch_all(MYSQLI_ASSOC) : [];
    $stmt->close();
    jsonResponse(200, ['widgets' => $widgets]);
}
$input = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($input) && $method !== 'DELETE') {jsonResponse(400, ['error' => 'invalid_json']);}
if ($method === 'POST') {
    $title = trim((string)($input['title'] ?? ''));
    $description = trim((string)($input['description'] ?? ''));
    $image = trim((string)($input['image'] ?? ''));
    if ($title === '') {jsonResponse(400, ['error' => 'title_required']);}
    $posStmt = $conn->prepare('SELECT COALESCE(MAX(position), -1) + 1 FROM widgets WHERE user_id = ?');
    $posStmt->bind_param('i', $userId);
    $posStmt->execute();
    $posStmt->bind_result($nextPos);
    $posStmt->fetch();
    $posStmt->close();
    $stmt = $conn->prepare(
        'INSERT INTO widgets (user_id, title, description, image, position)
         VALUES (?, ?, ?, ?, ?)'
    );
    $stmt->bind_param('isssi', $userId, $title, $description, $image, $nextPos);
    if (!$stmt->execute()) {$stmt->close();jsonResponse(500, ['error' => 'insert_failed']);}
    $newId = (int)$stmt->insert_id;
    $stmt->close();
    jsonResponse(201, [
        'widget' => [
            'id' => $newId,
            'title' => $title,
            'description' => $description,
            'image' => $image,
            'position' => (int)$nextPos
        ]]);
}
if ($method === 'PUT') {
    if (isset($input['order']) && is_array($input['order'])) {$stmt = $conn->prepare('UPDATE widgets SET position = ? WHERE id = ? AND user_id = ?');
        foreach ($input['order'] as $index => $widgetId) {
            $wid = (int)$widgetId;
            $pos = (int)$index;
            $stmt->bind_param('iii', $pos, $wid, $userId);
            $stmt->execute();
        }
        $stmt->close();
        jsonResponse(200, ['ok' => true]);
    }
    $id = (int)($input['id'] ?? 0);
    $title = trim((string)($input['title'] ?? ''));
    $description = trim((string)($input['description'] ?? ''));
    $image = trim((string)($input['image'] ?? ''));
    if ($id <= 0 || $title === '') {jsonResponse(400, ['error' => 'invalid_data']);}
    $stmt = $conn->prepare(
        'UPDATE widgets
         SET title = ?, description = ?, image = ?
         WHERE id = ? AND user_id = ?'
    );
    $stmt->bind_param('sssii', $title, $description, $image, $id, $userId);
    $stmt->execute();
    $stmt->close();
    jsonResponse(200, ['ok' => true]);
}
if ($method === 'DELETE') {
    $id = (int)($_GET['id'] ?? ($input['id'] ?? 0));
    if ($id <= 0) {
        jsonResponse(400, ['error' => 'invalid_id']);
    }
    $stmt = $conn->prepare('DELETE FROM widgets WHERE id = ? AND user_id = ?');
    $stmt->bind_param('ii', $id, $userId);
    $stmt->execute();
    $stmt->close();
    jsonResponse(200, ['ok' => true]);
}
header('Allow: GET, POST, PUT, DELETE');
jsonResponse(405, ['error' => 'method_not_allowed']);
?>