
- Frontend: http://localhost:8080
- Backend API: http://localhost:3000
- Database: localhost:5432

## 📊 Các lệnh Docker hữu ích

# Xem containers đang chạy
docker ps

# Xem logs của container
docker logs demo_backend

# Vào terminal của container
docker exec -it demo_backend sh

# Dừng tất cả containers
docker-compose down

# Dừng và xóa volumes
docker-compose down -v

# Rebuild containers
docker-compose up --build

# Scale service (ví dụ: chạy 3 backend instances)
docker-compose up --scale backend=3

# Xem resource usage
docker stats