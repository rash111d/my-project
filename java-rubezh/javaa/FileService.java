import java.io.FileWriter;
import java.util.ArrayList;

public class FileService {

    public void writeUsers(ArrayList<User> users) {

        try {

            FileWriter writer = new FileWriter("users.txt");

            for (User u : users) {
                writer.write(u.toString() + "\n");
            }

            writer.close();

            System.out.println("Пользователи успешно записаны в файл users.txt");

        } catch (Exception e) {
            System.out.println("Ошибка");
        }
    }
}