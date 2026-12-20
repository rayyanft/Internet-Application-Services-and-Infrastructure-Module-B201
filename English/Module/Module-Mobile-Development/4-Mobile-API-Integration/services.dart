import 'dart:convert';
import 'package:http/http.dart' as http;

Future<List<String>> loadServices() async {
  final uri = Uri.parse('https://jsonplaceholder.typicode.com/posts');
  final response = await http.get(uri);

  // Reject any non-2xx HTTP status before attempting to decode JSON
  if (response.statusCode < 200 || response.statusCode >= 300) {
    throw Exception('API service responded with error status ${response.statusCode}');
  }

  final decoded = jsonDecode(response.body) as List<dynamic>;
  return decoded
      .take(5)
      .map((item) => item['title'] as String)
      .toList();
}
