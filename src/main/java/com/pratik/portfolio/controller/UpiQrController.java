package com.pratik.portfolio.controller;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Map;

@RestController
@RequestMapping("/api/upi")
public class UpiQrController {

    private static final int QR_SIZE = 320;

    @GetMapping(value = "/qr", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> createQr(@RequestParam String payload) {
        validatePayload(payload);

        try {
            BitMatrix matrix = new QRCodeWriter().encode(
                    payload,
                    BarcodeFormat.QR_CODE,
                    QR_SIZE,
                    QR_SIZE,
                    Map.of(
                            EncodeHintType.MARGIN, 2,
                            EncodeHintType.CHARACTER_SET, StandardCharsets.UTF_8.name()
                    )
            );

            BufferedImage image = new BufferedImage(QR_SIZE, QR_SIZE, BufferedImage.TYPE_INT_RGB);
            for (int y = 0; y < QR_SIZE; y++) {
                for (int x = 0; x < QR_SIZE; x++) {
                    image.setRGB(x, y, matrix.get(x, y) ? 0xFF000000 : 0xFFFFFFFF);
                }
            }

            ByteArrayOutputStream output = new ByteArrayOutputStream();
            ImageIO.write(image, "png", output);
            return ResponseEntity.ok()
                    .contentType(MediaType.IMAGE_PNG)
                    .cacheControl(CacheControl.noStore())
                    .body(output.toByteArray());
        } catch (WriterException | IOException exception) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Unable to create UPI QR code.", exception);
        }
    }

    private void validatePayload(String payload) {
        if (payload == null || payload.length() > 512) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid UPI payment payload.");
        }

        try {
            URI uri = URI.create(payload);
            if (!"upi".equalsIgnoreCase(uri.getScheme()) || !"pay".equalsIgnoreCase(uri.getAuthority())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only UPI payment links can be encoded.");
            }

            String query = URLDecoder.decode(uri.getRawQuery() == null ? "" : uri.getRawQuery(), StandardCharsets.UTF_8);
            boolean hasPayee = Arrays.stream(query.split("&"))
                    .anyMatch(parameter -> parameter.startsWith("pa=") && parameter.length() > 3);
            if (!hasPayee) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The UPI payment link must include a payee ID.");
            }
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid UPI payment payload.", exception);
        }
    }
}
