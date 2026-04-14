package sn.webg.smartmifin.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.models.DocumentDTO;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.services.DocumentService;

import java.util.Map;

@RestController
@RequestMapping("/documents")
@Tag(name = "documents-controller", description = "documents controller")
@RequiredArgsConstructor
public class DocumentController {
        private final DocumentService documentService;
        private final ObjectMapper objectMapper;

        private static final String HEADER_PREFIX = "attachment; filename=\"";
        private static final String HEADER_SUFFIX = "\"";
        private static final String MEDIA_TYPE = "application/octet-stream";

        @Operation(summary = "Create document", description = "this endpoint take input document and save it")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "201", description = "Success"),
                        @ApiResponse(responseCode = "400", description = "Request sent by the phase was syntactically incorrect"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @PostMapping(consumes = {
                        MediaType.APPLICATION_JSON_VALUE,
                        MediaType.MULTIPART_FORM_DATA_VALUE })
        @ResponseStatus(HttpStatus.CREATED)
        public Response<Object> createDocument(@RequestPart(name = "file", required = false) MultipartFile file,
                        @RequestPart(name = "DocumentDTO", required = true) String document) {
                try {
                        var dto = documentService.createDocument(file, document);
                        return Response.ok().setPayload(dto).setMessage("document créé");
                } catch (Exception ex) {
                        return Response.badRequest().setMessage(ex.getMessage());
                }
        }

        @Operation(summary = "Update document", description = "this endpoint take input document and save it")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "201", description = "Success"),
                        @ApiResponse(responseCode = "400", description = "Request sent by the phase was syntactically incorrect"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @PutMapping(path = "/{documentId}", consumes = {
                        MediaType.APPLICATION_JSON_VALUE,
                        MediaType.MULTIPART_FORM_DATA_VALUE })
        @ResponseStatus(HttpStatus.OK)
        public Response<Object> updateDocument(
                        @Parameter(name = "documentId", description = "the document id updated") @PathVariable Long documentId,
                        @RequestPart(name = "file", required = false) MultipartFile file,
                        @RequestPart(name = "DocumentDTO", required = true) String document) {
                try {
                        var documentDTO = objectMapper.readValue(document, DocumentDTO.class);
                        documentDTO.setId(documentId);
                        var dto = documentService.updateDocument(file, documentDTO);
                        return Response.ok().setPayload(dto).setMessage("document modifié");
                } catch (Exception ex) {
                        return Response.badRequest().setMessage(ex.getMessage());
                }
        }

        @Operation(summary = "Download file document", description = "this endpoint is used to read a file and download it.")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Success"),
                        @ApiResponse(responseCode = "400", description = "Request sent by the file was syntactically incorrect"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @GetMapping(value = "/{id}/_download")
        @ResponseStatus(HttpStatus.OK)
        public ResponseEntity<InputStreamResource> readFile(
                        @Parameter(description = "Identifiant of document, must be unique", required = true) @PathVariable("id") Long id) {

                DownloadFile downloadFile = documentService.readFile(id);
                String headerValues = "attachment; filename=\"" + downloadFile.getFileName() + "\"";

                return ResponseEntity.ok()
                                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                                .header(HttpHeaders.CONTENT_DISPOSITION, headerValues)
                                .body(new InputStreamResource(downloadFile.getInputStream()));
        }

        @Operation(summary = "View file document", description = "this endpoint is used to view a file inline.")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Success"),
                        @ApiResponse(responseCode = "400", description = "Request sent by the file was syntactically incorrect"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @GetMapping(value = "/{id}/_view")
        @ResponseStatus(HttpStatus.OK)
        public ResponseEntity<InputStreamResource> viewDocumentContent(
                        @Parameter(description = "Identifiant of document", required = true) @PathVariable("id") Long id) {

                DownloadFile downloadFile = documentService.readFile(id);
                String fileName = downloadFile.getFileName().toLowerCase();

                MediaType mediaType = MediaType.APPLICATION_OCTET_STREAM;
                if (fileName.endsWith(".pdf")) {
                        mediaType = MediaType.APPLICATION_PDF;
                } else if (fileName.endsWith(".png")) {
                        mediaType = MediaType.IMAGE_PNG;
                } else if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
                        mediaType = MediaType.IMAGE_JPEG;
                }

                String headerValues = "inline; filename=\"" + downloadFile.getFileName() + "\"";

                return ResponseEntity.ok()
                                .contentType(mediaType)
                                .header(HttpHeaders.CONTENT_DISPOSITION, headerValues)
                                .body(new InputStreamResource(downloadFile.getInputStream()));
        }

        @ApiResponses(value = {
                        @ApiResponse(responseCode = "204", description = "No content"),
                        @ApiResponse(responseCode = "400", description = "Request sent by the document was syntactically incorrect"),
                        @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @DeleteMapping("/{id}")
        @ResponseStatus(HttpStatus.NO_CONTENT)
        public void deleteDocument(
                        @Parameter(name = "id", description = "the document id deleted") @PathVariable Long id) {
                documentService.deleteDocument(id);
        }

        @Operation(summary = "Read the document", description = "This endpoint is used to read document  it take input name document")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Success"),
                        @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
                        @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @GetMapping("/{id}")
        @ResponseStatus(HttpStatus.OK)
        public Response<Object> readDocument(
                        @Parameter(name = "id", description = "the document id to read") @PathVariable Long id) {
                try {
                        var dto = documentService.readDocument(id);
                        ;
                        return Response.ok().setPayload(dto).setMessage("document trouvé");
                } catch (Exception ex) {
                        return Response.badRequest().setMessage(ex.getMessage());
                }
        }

        @Operation(summary = "Set document as principal", description = "Marks a document as the principal document and unsets others in same category")
        @PatchMapping("/{id}/principal")
        @ResponseStatus(HttpStatus.OK)
        public Response<Object> setPrincipal(
                        @Parameter(name = "id", description = "the document id to set as principal") @PathVariable Long id) {
                try {
                        var dto = documentService.setPrincipal(id);
                        return Response.ok().setPayload(dto).setMessage("Document défini comme principal");
                } catch (Exception ex) {
                        return Response.badRequest().setMessage(ex.getMessage());
                }
        }

        @Operation(summary = "Read documents by category and entity id", description = "Returns all documents for a given category and entity id")
        @GetMapping("/by-entity")
        @ResponseStatus(HttpStatus.OK)
        public Response<Object> readAllByCategoryAndId(
                        @RequestParam String category,
                        @RequestParam Long categoryId) {
                try {
                        var docs = documentService.readAllByCategoryAndId(category, categoryId);
                        return Response.ok().setPayload(docs);
                } catch (Exception ex) {
                        return Response.badRequest().setMessage(ex.getMessage());
                }
        }

        @Operation(summary = "Read all documents", description = "It take input param of the page and turn this list related")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Success"),
                        @ApiResponse(responseCode = "500", description = "Internal server error during request processing") })
        @ResponseStatus(HttpStatus.OK)
        @GetMapping
        public Response<Object> readAllDocument(
                        @RequestParam Map<String, String> searchParams, Pageable pageable) {
                try {
                        var page = documentService.readAllDocument(searchParams, pageable);
                        Response.PageMetadata metadata = Response.PageMetadata.builder()
                                        .number(page.getNumber())
                                        .totalElements(page.getTotalElements())
                                        .size(page.getSize())
                                        .totalPages(page.getTotalPages())
                                        .build();
                        return Response
                                        .ok().setPayload(page.getContent())
                                        .setMetadata(metadata);
                } catch (Exception ex) {
                        return Response.badRequest().setMessage(ex.getMessage());
                }
        }

}
