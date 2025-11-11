# Use official Nginx image
FROM nginx:alpine

# Copy your HTML file into the nginx web directory
COPY index.html /usr/share/nginx/html/

# Expose port 80
EXPOSE 80
