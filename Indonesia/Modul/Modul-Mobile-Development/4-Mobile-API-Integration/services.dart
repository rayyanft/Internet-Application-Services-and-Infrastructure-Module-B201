import 'dart:convert';
import 'package:http/http.dart' as http;

Future<List<String>> loadServices() async {
  final uri = Uri.parse('https://jsonplaceholder.typicode.com/posts');
  final response = await http.get(uri);

  // Pastikan hanya respons sukses (2xx) yang diproses menjadi data
  if (response.statusCode < 200 || response.statusCode >= 300) {
    throw Exception('Layanan memberi status ${response.statusCode}');
  }

  final decoded = jsonDecode(response.body) as List<dynamic>;
  return decoded
      .take(5)
      .map((item) => item['title'] as String)
      .toList();
}
