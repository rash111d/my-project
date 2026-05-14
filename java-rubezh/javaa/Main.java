import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {

        ArrayList<User> users = new ArrayList<>();

        users.add(new User(1, "Ayan", "ayan@mail.com"));
        users.add(new User(2, "Dana", "dana@mail.com"));
        users.add(new User(3, "Madiyar", "madiyar@mail.com"));

        System.out.println("Список пользователей из базы данных:");

        for (User u : users) {
            System.out.println(u);
        }

        FileService fs = new FileService();

        fs.writeUsers(users);
    }
}