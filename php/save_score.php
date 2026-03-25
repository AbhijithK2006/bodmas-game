<?php
session_start();

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (isset($data['level']) && is_numeric($data['level'])) {
        $completed_level = intval($data['level']);
        $next_level = $completed_level + 1;
        
        // Update max level if they beat their previous high score
        if (!isset($_SESSION['bodmas_max_level']) || $next_level > $_SESSION['bodmas_max_level']) {
            $_SESSION['bodmas_max_level'] = $next_level;
        }
        
        echo json_encode(['success' => true, 'new_max' => $_SESSION['bodmas_max_level']]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Invalid level data']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Invalid method']);
}
?>
