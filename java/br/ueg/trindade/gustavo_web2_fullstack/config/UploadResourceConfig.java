package br.ueg.trindade.gustavo_web2_fullstack.config;

import java.nio.file.Path;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class UploadResourceConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        Path pastaUploads = Path.of("uploads", "catalogo").toAbsolutePath().normalize();
        String local = pastaUploads.toUri().toString();
        if (!local.endsWith("/")) {
            local += "/";
        }
        registry.addResourceHandler("/uploads/catalogo/**")
                .addResourceLocations(local);
    }
}
