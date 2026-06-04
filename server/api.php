<?php
/**
 * Lanternhaven — the whole backend. One endpoint, two verbs:
 *   GET  /api.php?id=<playerId>        -> { found: bool, data?: {...} }
 *   POST /api.php  { id, nickname, age, data }  -> { ok: bool }
 *
 * A "player" is a nickname+age (no auth — the combo IS the id). Their entire
 * save is one JSON blob. Same-origin is expected (serve this alongside the
 * built app), so no CORS is needed.
 */

header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

require __DIR__ . '/config.php'; // defines DB_HOST, DB_NAME, DB_USER, DB_PASS

function db(): PDO {
  static $pdo = null;
  if ($pdo === null) {
    $pdo = new PDO(
      'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
      DB_USER,
      DB_PASS,
      [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );
  }
  return $pdo;
}

function fail(int $code, string $msg): void {
  http_response_code($code);
  echo json_encode(['ok' => false, 'error' => $msg]);
  exit;
}

try {
  $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

  if ($method === 'GET') {
    $id = isset($_GET['id']) ? substr(trim((string) $_GET['id']), 0, 120) : '';
    if ($id === '') { echo json_encode(['found' => false]); exit; }
    $stmt = db()->prepare('SELECT data FROM players WHERE id = ?');
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if (!$row) { echo json_encode(['found' => false]); exit; }
    echo json_encode(['found' => true, 'data' => json_decode($row['data'])]);
    exit;
  }

  if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    if (strlen($raw) > 4000000) fail(413, 'payload too large'); // ~4MB cap
    $body = json_decode($raw, true);
    if (!is_array($body) || empty($body['id'])) fail(400, 'bad request');

    $id       = substr(trim((string) $body['id']), 0, 120);
    $nickname = isset($body['nickname']) ? substr(trim((string) $body['nickname']), 0, 80) : '';
    $age      = isset($body['age']) ? (int) $body['age'] : 0;
    $data     = isset($body['data']) ? json_encode($body['data']) : '{}';
    if ($id === '') fail(400, 'bad id');

    $stmt = db()->prepare(
      'INSERT INTO players (id, nickname, age, data) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE nickname = VALUES(nickname), age = VALUES(age), data = VALUES(data)'
    );
    $stmt->execute([$id, $nickname, $age, $data]);
    echo json_encode(['ok' => true]);
    exit;
  }

  fail(405, 'method not allowed');
} catch (Throwable $e) {
  // Never leak internals to the client.
  fail(500, 'server error');
}
