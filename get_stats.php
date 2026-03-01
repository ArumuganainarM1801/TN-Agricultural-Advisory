<?php
header('Content-Type: application/json');

// Database configuration
$host = 'localhost';
$dbname = 'agricultural_advisory';
$username = 'root'; // Change this to your MySQL username
$password = 'root'; // Change this to your MySQL password

try {
    // Create connection
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stats = [];
    
    // Get total searches
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM search_logs");
    $stats['total_searches'] = $stmt->fetch(PDO::FETCH_ASSOC)['total'];
    
    // Get top districts
    $stmt = $pdo->query("
        SELECT district, COUNT(*) as count 
        FROM search_logs 
        GROUP BY district 
        ORDER BY count DESC 
        LIMIT 10
    ");
    $stats['top_districts'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get searches by language
    $stmt = $pdo->query("
        SELECT language, COUNT(*) as count 
        FROM search_logs 
        GROUP BY language
    ");
    $stats['searches_by_language'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get recent searches
    $stmt = $pdo->query("
        SELECT district, temperature, search_time 
        FROM search_logs 
        ORDER BY search_time DESC 
        LIMIT 10
    ");
    $stats['recent_searches'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'data' => $stats]);
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}
?>