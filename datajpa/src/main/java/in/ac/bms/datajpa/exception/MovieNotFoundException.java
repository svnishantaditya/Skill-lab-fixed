package in.ac.bms.datajpa.exception;

public class MovieNotFoundException extends RuntimeException {

    public MovieNotFoundException(String message) {

        super(message);
    }
}