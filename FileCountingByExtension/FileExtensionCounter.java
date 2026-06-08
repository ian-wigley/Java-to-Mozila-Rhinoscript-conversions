package FileCountingByExtension;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Stream;

public class FileExtensionCounter {
    private static final Logger LOGGER = Logger.getLogger(FileExtensionCounter.class.getName());

    public static void main(String[] args) {
        String directoryPath = "/path/to/your/directory";
        String fileExtension = ".txt"; // Example: .txt, .java, .log, etc.

        int count = countFilesByExtension(directoryPath, fileExtension);
        System.out.println("Number of " + fileExtension + " files: " + count);
    }

    public static int countFilesByExtension(String directoryPath, String fileExtension) {
        Path path = Paths.get(directoryPath);
        int count = 0;

        try (Stream<Path> paths = Files.walk(path)) {
            count = (int) paths
                    .filter(Files::isRegularFile)
                    .filter(p -> p.toString().toLowerCase().endsWith(fileExtension.toLowerCase()))
                    .count();
        } catch (IOException e) {
            LOGGER.log(Level.SEVERE, "Error while traversing the directory", e);
        }

        return count;
    }
}
