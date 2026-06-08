var Paths = java.nio.file.Paths;
var Files = java.nio.file.Files;

function countFilesByExtension(directoryPath, fileExtension) {
    var path = Paths.get(directoryPath);

    try {
        var stream = Files.walk(path);

        try {
            var count = stream
                .filter(function(p) {
                    return Files.isRegularFile(p);
                })
                .filter(function(p) {
                    return p.toString()
                            .toLowerCase()
                            .endsWith(fileExtension.toLowerCase());
                })
                .count();

            return count;
        } finally {
            stream.close();
        }
    } catch (e) {
        java.lang.System.err.println(
            "Error while traversing the directory: " + e.getMessage()
        );
        return 0;
    }
}