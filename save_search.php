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
    
    // Get POST data
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!$data) {
        throw new Exception('Invalid data received');
    }
    
    // Prepare SQL statement
    $stmt = $pdo->prepare("
        INSERT INTO search_logs (district, temperature, humidity, weather_condition, language, user_agent) 
        VALUES (:district, :temperature, :humidity, :weather_condition, :language, :user_agent)
    ");
    
    // Execute with data
    $stmt->execute([
        ':district' => $data['district'],
        ':temperature' => $data['temperature'],
        ':humidity' => $data['humidity'],
        ':weather_condition' => $data['weatherCondition'],
        ':language' => $data['language'],
        ':user_agent' => $data['userAgent']
    ]);
    
    echo json_encode(['success' => true, 'message' => 'Search data saved successfully']);
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>