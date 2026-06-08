importPackage(java.nio.file);
importPackage(java.nio.file.attribute);
importPackage(java.io);

function countFilesByExtension(directoryPath, fileExtension) {
    var path = Paths.get(directoryPath);
    var count = 0;

    try {
        var paths = java.nio.file.Files.walk(path);

        try {
            var iterator = paths.iterator();

            while (iterator.hasNext()) {
                var p = iterator.next();

                if (java.nio.file.Files.isRegularFile(p)) {
                    var fileName = p.toString().toLowerCase();

                    if (fileName.endsWith(fileExtension.toLowerCase())) {
                        count++;
                    }
                }
            }
        } finally {
            paths.close();
        }

    } catch (e) {
        java.lang.System.err.println(
            "Error while traversing the directory: " + e.getMessage()
        );
    }

    return count;
}

// Example usage
var directoryPath = "/path/to/your/directory";
var fileExtension = ".txt";

var count = countFilesByExtension(directoryPath, fileExtension);

java.lang.System.out.println(
    "Number of " + fileExtension + " files: " + count
);
