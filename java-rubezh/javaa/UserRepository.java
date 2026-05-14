import java.util.ArrayList;
import java.util.List;

public class UserRepository {

    public List<User> getAllUsers() {

        List<User> users = new ArrayList<>();

        users.add(new User(1, "Ayan", "ayan@mail.com"));
        users.add(new User(2, "Dana", "dana@mail.com"));
        users.add(new User(3, "Madiyar", "madiyar@mail.com"));

        return users;
    }
}